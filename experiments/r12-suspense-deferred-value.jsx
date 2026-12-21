// Q: the update is urgent, but the suspending component reads a useDeferredValue of it.
import { Suspense, createRef, use, useDeferredValue, useState } from 'react';
import { mount, out, say, sleep, snap, deferred, $ } from './h.js';
const ref = createRef();
let load;
function Results({ p }) { return <p id="results">{p ? use(p) : 'no results yet'}</p>; }
function App() {
  const [p, setP] = useState(null); load = setP;
  const dp = useDeferredValue(p);
  return (
    <Suspense fallback={<p id="fallback">Loading...</p>}>
      <input id="inside" ref={ref} />
      <Results p={dp} />
    </Suspense>
  );
}
window.__done = (async () => {
  await mount(<App />);
  const first = $('inside');
  const d = deferred();
  load(d.promise); await sleep(800);
  say(`fallback in DOM: ${!!$('fallback')}`);
  snap('still pending', 'inside', ref, first);
  d.resolve('3 results'); await sleep(1200);
  snap('resolved', 'inside', ref, first);
  return out;
})();
