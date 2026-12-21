// Q: how many times does a stable callback ref run on a plain first mount? (Compare the three conditions.)
import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { mount, out, log, flush } from './h.js';
function App() {
  const obj = useRef(null);
  const ref = useCallback((node) => {
    log('ref attach'); obj.current = node;
    return () => { log('ref cleanup'); obj.current = null; };
  }, []);
  useLayoutEffect(() => { log('layout effect'); return () => log('layout cleanup'); }, []);
  useEffect(() => { log('effect'); return () => log('effect cleanup'); }, []);
  return <input ref={ref} />;
}
window.__done = (async () => {
  await mount(<App />); flush('first mount');
  return out;
})();
