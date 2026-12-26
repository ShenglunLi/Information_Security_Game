import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const defaultStory = require('../src/story.js');
const { createEngine } = require('../src/engine.js');
const source = await readFile(new URL('../src/app.js', import.meta.url), 'utf8');
const resultsSource = await readFile(new URL('../src/results-ui.js', import.meta.url), 'utf8');
const achievements = require('../src/achievements.js');
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

// Minimal DOM host for interaction checks, without controlling the user's browser.
export function createApp({ reducedMotion = true, storage = new Map(), blocked = false, story = defaultStory } = {}) {
  const timeouts = new Map();
  const intervals = new Map();
  const windowEvents = {};
  let timerId = 0;
  class Element {
    constructor(tag = 'div') {
      this.tag = tag; this.children = []; this.events = {}; this.attributes = {};
      this.hidden = false; this.open = false; this.complete = true; this.naturalWidth = 100;
      this.classList = new Set();
      this.classList.contains = name => this.classList.has(name);
      this.classList.remove = (...names) => names.forEach(name => this.classList.delete(name));
      this.classList.toggle = (name, enabled) => enabled ? this.classList.add(name) : this.classList.delete(name);
    }
    set textContent(value) { this.text = value; this.children = []; }
    get textContent() { return (this.text || '') + this.children.map(child => child.textContent).join(''); }
    get childElementCount() { return this.children.length; }
    set src(value) { this.attributes.src = value; }
    get src() { return this.attributes.src; }
    getAttribute(name) { return this.attributes[name]; }
    setAttribute(name, value) { this.attributes[name] = value; }
    removeAttribute(name) { delete this.attributes[name]; }
    append(...children) { this.children.push(...children); }
    replaceChildren(...children) { this.children = children; this.text = ''; }
    addEventListener(type, handler) { (this.events[type] ||= []).push(handler); }
    focus() { document.activeElement = this; }
    closest(selector) { return selector === 'button' && this.tag === 'button' ? this : null; }
    showModal() { this.open = true; }
    close() { this.open = false; }
    click() { if (this.disabled) return; for (const handler of this.events.click || []) handler({ currentTarget: this, target: this, stopPropagation() {} }); }
  }
  const elements = new Map([...html.matchAll(/<([a-z]+)([^>]*\bid="([^"]+)"[^>]*)>/g)].map(([, tag, attributes, id]) => {
    const element = new Element(tag);
    element.hidden = /\bhidden\b/.test(attributes);
    element.disabled = /\bdisabled\b/.test(attributes);
    return [id, element];
  }));
  const document = {
    activeElement: null, events: {},
    getElementById(id) { assert.ok(elements.has(id), `Missing element ${id}`); return elements.get(id); },
    createElement(tag) { return new Element(tag); },
    addEventListener(type, handler) { this.events[type] = handler; }
  };
  const image = class { set src(value) { this.onload?.(); } };
  const context = vm.createContext({
    window: { localStorage: { getItem(key) { if(blocked) throw Error('blocked'); return storage.get(key) ?? null; }, setItem(key,value) { if(blocked) throw Error('blocked'); storage.set(key,value); } }, VN_STORY: story, VN_ENGINE: { createEngine }, matchMedia: () => ({ matches: reducedMotion }), addEventListener(type, handler) { windowEvents[type] = handler; } },
    document, Image: image, VN_ACHIEVEMENTS:achievements,
    setInterval: (callback, delay) => { const id = ++timerId; intervals.set(id, { callback, delay }); return id; }, clearInterval: id => intervals.delete(id),
    setTimeout: callback => { const id = ++timerId; timeouts.set(id, callback); return id; },
    clearTimeout: id => timeouts.delete(id)
  });
  vm.runInContext(resultsSource,context);
  context.window.VN_RESULTS=context.VN_RESULTS;
  vm.runInContext(source,context);
  return {
    storage,
    startAt(startId) {
      storage.set(story.saveKey,JSON.stringify({version:story.version,state:createEngine(story).start(startId)}));
      Object.assign(this,createApp({reducedMotion,storage,blocked,story}));
      this.get('continue-button').click();
    },
    get: id => document.getElementById(id),
    next() { document.getElementById('advance-button').click(); },
    key(key, extra = {}) { document.events.keydown({ key, target: document.activeElement || new Element(), preventDefault() {}, ...extra }); },
    release() { document.events.keyup({ key: 'Control' }); },
    blur() { windowEvents.blur(); },
    hide() { document.hidden = true; document.events.visibilitychange(); },
    skipTick() { for (const { callback, delay } of [...intervals.values()]) if (delay === 120) callback(); },
    typingTick() { for (const { callback, delay } of [...intervals.values()]) if (delay === 24) callback(); },
    async until(predicate) {
      for (let attempt = 0; attempt < 30; attempt++) {
        for (let microtask = 0; microtask < 6; microtask++) await Promise.resolve();
        if (predicate()) return;
        const pending = timeouts.entries().next().value;
        assert.ok(pending, 'Expected UI state was not reached');
        const [id, callback] = pending;
        timeouts.delete(id); callback();
      }
      throw Error('Expected UI state was not reached');
    },
    async settle() {
      for (let attempt = 0; attempt < 30; attempt++) {
        for (let microtask = 0; microtask < 6; microtask++) await Promise.resolve();
        if (!timeouts.size) return;
        const [id, callback] = timeouts.entries().next().value;
        timeouts.delete(id); callback();
      }
      throw Error('UI timers did not settle');
    }
  };
}

