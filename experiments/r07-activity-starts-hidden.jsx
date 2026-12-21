// Q: an <Activity> that is hidden from the very first render. Is the element created? Is the ref set?
//    And does a callback ref's cleanup run on hide?
import { Activity, createRef, useCallback, useState } from 'react';
import { mount, out, sleep, snap, log, flush, $ } from './h.js';
const ref = createRef();
let setMode;
function App() {
  const [mode, s] = useState('hidden'); setMode = s;
  const cb = useCallback((node) => {
    log('callback: attach');
    return () => log('callback: cleanup');
  }, []);
  return <Activity mode={mode}><input id="field" ref={ref} /><i ref={cb} /></Activity>;
}
window.__done = (async () => {
  await mount(<App />);
  const first = $('field');
  snap('hidden since mount', 'field', ref); flush('  callback ref');
  setMode('visible'); await sleep();
  snap('first show', 'field', ref, first); flush('  callback ref');
  setMode('hidden'); await sleep();
  snap('hidden', 'field', ref, first); flush('  callback ref');
  setMode('visible'); await sleep();
  snap('shown again', 'field', ref, first); flush('  callback ref');
  return out;
})();
