// Q: what does ref.current hold inside effect cleanups when an Activity hides, and on a real unmount?
import { Activity, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { mount, out, events, log, flush, sleep } from './h.js';
let set;
const v = (x) => (x ? 'input' : 'null');
function Field() {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const node = ref.current;
    return () => log(`useLayoutEffect cleanup: ref.current=${v(ref.current)}, captured=${v(node)}`);
  }, []);
  useEffect(() => {
    const node = ref.current;
    return () => log(`useEffect cleanup: ref.current=${v(ref.current)}, captured=${v(node)}`);
  }, []);
  return <input ref={ref} />;
}
function App() {
  const [s, _s] = useState('visible'); set = _s;
  return s === 'gone' ? null : <Activity mode={s}><Field /></Activity>;
}
window.__done = (async () => {
  await mount(<App />); events.length = 0;
  set('hidden'); await sleep(); flush('Activity hide');
  set('visible'); await sleep(); events.length = 0;
  set('gone'); await sleep(); flush('real unmount ');
  return out;
})();
