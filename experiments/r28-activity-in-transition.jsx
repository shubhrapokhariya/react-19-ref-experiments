// Q: does wrapping the hide in startTransition keep the ref? (r06 hides with a plain setState.)
import { Activity, createRef, startTransition, useState } from 'react';
import { mount, out, sleep, snap, $ } from './h.js';
const ref = createRef();
let setMode;
function App() {
  const [mode, s] = useState('visible'); setMode = s;
  return <Activity mode={mode}><input id="field" ref={ref} /></Activity>;
}
window.__done = (async () => {
  await mount(<App />);
  const first = $('field');
  snap('visible', 'field', ref);
  startTransition(() => setMode('hidden')); await sleep();
  snap('hidden inside a Transition', 'field', ref, first);
  startTransition(() => setMode('visible')); await sleep();
  snap('shown inside a Transition', 'field', ref, first);
  return out;
})();
