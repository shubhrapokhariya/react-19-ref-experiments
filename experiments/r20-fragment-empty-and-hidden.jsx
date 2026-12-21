// Q: does a Fragment ref follow the same rules? Null with zero children? Null inside a hidden Activity?
import { Activity, Fragment, createRef, useState } from 'react';
import { mount, out, say, sleep } from './h.js';
const ref = createRef();
let set;
function App() {
  const [st, s] = useState({ n: 0, mode: 'visible' }); set = s;
  return <Activity mode={st.mode}><Fragment ref={ref}>{st.n > 0 && <p>child</p>}</Fragment></Activity>;
}
const show = (label) => say(`${label.padEnd(22)} <p> in DOM: ${String(!!document.querySelector('p')).padEnd(5)}  ref.current: ${ref.current ? 'FragmentInstance' : 'null'}`);
window.__done = (async () => {
  await mount(<App />); show('no children');
  set({ n: 1, mode: 'visible' }); await sleep(); show('one child');
  const first = ref.current;
  set({ n: 1, mode: 'hidden' }); await sleep(); show('Activity hidden');
  set({ n: 1, mode: 'visible' }); await sleep(); show('Activity visible');
  say(`same FragmentInstance as before hiding: ${ref.current === first}`);
  return out;
})();
