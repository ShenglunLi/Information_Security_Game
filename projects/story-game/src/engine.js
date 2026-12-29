(function (root) {
  'use strict';
  function createEngine(story) {
    const node = state => {
      const current = story.nodes[state.nodeId];
      let described = current?.textKey ? { ...current, text: story.describe(current.textKey, state.flags) } : current;
      if (described?.endingFlag) described = { ...described, ending:state.flags[described.endingFlag] || described.ending };
      if (described?.type === 'choice') {
        const choices = described.choices.filter(choice => matches(state.flags, choice.when));
        if (!choices.length) throw new Error('此決策沒有可用行動');
        return { ...described, choices };
      }
      return described;
    };
    const value = (flags, key) => key === 'anyRisk' ? story.anyRisk(flags) : story.conditionValue ? story.conditionValue(flags,key) : flags[key];
    const matches = (flags, when) => !when || Object.entries(when).every(([key, expected]) => expected === false ? !value(flags, key) : value(flags, key) === expected);
    const cloneFlags = flags => ({ ...flags });
    function effects(flags, item) {
      const result = { ...flags, ...item.set };
      for (const rule of item.setWhen || []) if (matches(flags, rule.when)) Object.assign(result, rule.set);
      for (const [key, amount] of Object.entries(item.add || {})) {
        if (!Number.isFinite(amount) || (result[key] !== undefined && !Number.isFinite(result[key]))) throw new Error('無效的積分變化');
        result[key] = (result[key] || 0) + amount;
      }
      return result;
    }
    function enterScene(state) {
      const visited = new Set();
      while (node(state)?.type === 'scene' || node(state)?.type === 'route' || !matches(state.flags, node(state)?.when) || node(state)?.interactions?.every(item => state.flags[item.completedFlag])) {
        if (visited.has(state.nodeId)) throw new Error('場景連結形成循環');
        visited.add(state.nodeId);
        const current = node(state);
        const nextId = current.type === 'route'
          ? (value(state.flags, current.flag) === (current.equals ?? true) ? current.yes : current.no)
          : current.next;
        if (!story.nodes[nextId]) throw new Error('場景連結不存在：' + nextId);
        state = { ...state, nodeId: nextId };
      }
      return state;
    }
    function start(startId = story.starts[0]) {
      if (!story.starts.includes(startId)) throw new Error('未知的起始章節');
      return enterScene({ startId, nodeId: startId, flags: { ...story.initialFlags }, history: [] });
    }
    function advance(state, choiceIndex) {
      const current = node(state);
      if (!current || current.type === 'end') return state;
      let target = current.next;
      let flags = effects(state.flags, current);
      let choiceLabel = null;
      if (current.type === 'choice' || (current.interactions && choiceIndex !== undefined)) {
        const choices = current.interactions || current.choices;
        if (!Number.isInteger(choiceIndex) || !choices[choiceIndex]) throw new Error('請先選擇一個選項');
        const choice = choices[choiceIndex];
        if (choice.rewind) return rewind(state, choice.next);
        if (choice.decisionId && Object.hasOwn(flags, 'action_' + choice.decisionId)) throw new Error('此決策已完成');
        target = choice.next;
        flags = effects(flags, choice);
        choiceLabel = choice.label;
      }
      if (!story.nodes[target]) throw new Error('劇情連結不存在：' + target);
      return enterScene({ startId: state.startId, nodeId: target, flags, history: [...state.history, { nodeId: state.nodeId, flags: cloneFlags(state.flags), choiceLabel }] });
    }
    function back(state) {
      if (!state.history.length) return state;
      const previous = state.history[state.history.length - 1];
      return { startId: state.startId, nodeId: previous.nodeId, flags: cloneFlags(previous.flags), history: state.history.slice(0, -1) };
    }
    function rewind(state, target) {
      for (let index = state.history.length - 1; index >= 0; index--) {
        const entry = state.history[index];
        if (entry.nodeId === target) return { startId:state.startId, nodeId:target, flags:cloneFlags(entry.flags), history:state.history.slice(0,index) };
      }
      throw new Error('找不到可返回的選項：' + target);
    }
    function visual(state) {
      const current = node(state);
      const chapter = story.chapters[current.chapter];
      return { background:current.background || chapter.background, location:current.location || chapter.location };
    }
    function log(state) {
      const chapter = node(state).chapter;
      return [...state.history, { nodeId: state.nodeId }].flatMap(entry => {
        const current = node({ nodeId:entry.nodeId, flags:entry.flags || state.flags });
        if (current.chapter !== chapter) return [];
        if (current.type === 'line') return [{ type: 'line', speaker: current.speaker || '', role: current.role || '', text: current.text, choiceLabel: entry.choiceLabel || '' }];
        if (current.type === 'choice') return [{ type: 'choice', text: current.text, choiceLabel: entry.choiceLabel || '' }];
        return [];
      });
    }
    function replay(saved) {
      if (!saved || !Array.isArray(saved.history) || saved.history.length > 2000) throw new Error('無效的進度紀錄');
      let restored = start(saved.startId);
      for (const entry of saved.history) {
        if (entry.nodeId !== restored.nodeId) throw new Error('進度路線不符');
        const current = node(restored);
        if (current.type === 'end') throw new Error('結局後仍有進度');
        const choices = current.interactions || current.choices;
        const index = choices && entry.choiceLabel !== null ? choices.findIndex(c => c.label === entry.choiceLabel && !c.rewind) : undefined;
        restored = advance(restored, index);
      }
      return restored;
    }
    function restore(saved) {
      const restored = replay(saved);
      if (JSON.stringify(restored) !== JSON.stringify(saved)) throw new Error('進度內容不符');
      return restored;
    }
    function restoreVersioned(saved, version) {
      if (version === story.version) return restore(saved);
      if (!story.compatibleVersions?.includes(version)) throw new Error('故事版本不相容');
      const previous = story.previousPreviews?.[version] || story.previousPreview;
      if (!previous) return restore(saved);
      const { endId } = previous;
      const chapters = previous.chapters || [previous.chapter];
      const legacyNodes = Object.fromEntries(Object.entries(story.nodes).filter(([, item]) => chapters.includes(item.chapter)).map(([id, item]) => [id, { ...item }]));
      legacyNodes[endId] = { id:endId, type:'end', chapter:chapters.at(-1), ending:'preview' };
      for (const item of Object.values(legacyNodes)) if (item.next && !legacyNodes[item.next]) item.next = endId;
      const validated = createEngine({ ...story, nodes:legacyNodes }).restore(saved);
      return validated.nodeId === endId ? replay(validated) : restore(validated);
    }
    return { start, node, advance, back, log, rewind, visual, restore, restoreVersioned };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { createEngine };
  else root.VN_ENGINE = { createEngine };
})(typeof globalThis !== 'undefined' ? globalThis : this);
