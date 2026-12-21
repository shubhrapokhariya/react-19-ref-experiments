// Q: after a real unmount, what is in the ref, and is the element in the DOM?
import { createRef, useState } from 'react';
import { mount, out, sleep, snap, $ } from './h.js';
const ref = createRef();
let setShow;
function App() {
  const [show, s] = useState(true); setShow = s;
  return show ? <input id="field" ref={ref} /> : null;
}
window.__done = (async () => {
  await mount(<App />);
  const first = $('field');
  snap('mounted', 'field', ref);
  setShow(false); await sleep();
  snap('unmounted', 'field', ref);
  setShow(true); await sleep();
  snap('mounted again', 'field', ref, first);
  return out;
})();
