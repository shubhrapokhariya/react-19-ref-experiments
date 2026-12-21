// Q: what does ref.current hold in the render body versus a layout effect, and what if the node changes?
import { useLayoutEffect, useRef, useState } from 'react';
import { mount, out, log, flush, sleep } from './h.js';
let bump, rekey;
const name = (n) => (n ? `<input id="${n.id}">` : 'null');
function App() {
  const ref = useRef(null);
  const [n, setN] = useState(0); bump = () => setN((x) => x + 1);
  const [k, setK] = useState('first'); rekey = () => setK('second');
  log(`render sees ${name(ref.current)}`);
  useLayoutEffect(() => { log(`layout effect sees ${name(ref.current)}`); });
  return <input key={k} id={k} data-n={n} ref={ref} />;
}
window.__done = (async () => {
  await mount(<App />); flush('first mount                ');
  bump(); await sleep(); flush('unrelated re-render        ');
  rekey(); await sleep(); flush('key changes (new <input>)  ');
  return out;
})();
