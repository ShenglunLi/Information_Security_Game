import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const {compile} = require('../scripts/build-story-content.cjs');
const {createStory} = require('../src/story.js');

// Keep the existing v2 manuscript and its regression coverage isolated from v3.
export const v2Story = createStory(compile('v2'));
