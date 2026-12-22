(function (root) {
  'use strict';
  function createEngine(story) {
    const node = state => story.nodes[state.nodeId];
    const cloneFlags = flags => ({ ...flags });
    function enterScene(state) {
      const visited = new Set();
      while (node(state)?.type === 'scene') {
        if (visited.has(state.nodeId)) throw new Error('場景連結形成循環');
        visited.add(state.nodeId);
        const nextId = node(state).next;
        if (!story.nodes[nextId]) throw new Error('場景連結不存在：' + nextId);
        state = { ...state, nodeId: nextId };
      }
      return state;
    }
    function start(startId = story.starts[0]) {
      if (!story.starts.includes(startId)) throw new Error('未知的起始章節');
      return enterScene({ startId, nodeId: startId, flags: {}, history: [] });
    }
    function advance(state, choiceIndex) {
      const current = node(state);
      if (!current || current.type === 'end') return state;
      let target = current.next;
      let flags = cloneFlags(state.flags);
      let choiceLabel = null;
      if (current.type === 'choice') {
        if (!Number.isInteger(choiceIndex) || !current.choices[choiceIndex]) throw new Error('請先選擇一個選項');
        const choice = current.choices[choiceIndex];
        target = choice.next;
        flags = { ...flags, ...choice.set };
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
    function log(state) {
      const chapter = node(state).chapter;
      return [...state.history, { nodeId: state.nodeId }].flatMap(entry => {
        const current = story.nodes[entry.nodeId];
        if (current.chapter !== chapter) return [];
        if (current.type === 'line') return [{ type: 'line', speaker: current.speaker || '', role: current.role || '', text: current.text }];
        if (current.type === 'choice') return [{ type: 'choice', text: current.text, choiceLabel: entry.choiceLabel || '' }];
        return [];
      });
    }
    return { start, node, advance, back, log };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { createEngine };
  else root.VN_ENGINE = { createEngine };
})(typeof globalThis !== 'undefined' ? globalThis : this);
