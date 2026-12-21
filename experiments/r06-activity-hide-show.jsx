// Q: what happens to an object ref when its <Activity> is hidden, and when it is shown again?
import { Activity, createRef, useState } from 'react';
import { mount, out, say, sleep, snap, $ } from './h.js';
const ref = createRef();
let setMode;
function App() {
  const [mode, s] = useState('visible'); setMode = s;
  return <Activity mode={mode}><input id="field" ref={ref} /></Activity>;
}
window.__done = (async () => {
  await mount(<App />);
  const first = $('field');
  first.value = 'typed before hiding';
  snap('visible', 'field', ref);
  setMode('hidden'); await sleep();
  snap('hidden', 'field', ref, first);
  say(`style attribute while hidden: ${$('field').getAttribute('style')}`);
  setMode('visible'); await sleep();
  snap('shown again', 'field', ref, first);
  say(`input value after all that: ${$('field').value}`);
  return out;
})();
