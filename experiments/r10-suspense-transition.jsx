// Q: the same suspension as r09, but the state update is wrapped in startTransition.
import { Suspense, createRef, startTransition, use, useState } from 'react';
import { mount, out, say, sleep, snap, deferred, $ } from './h.js';
const ref = createRef();
let load;
function Results({ p }) { return <p id="results">{p ? use(p) : 'no results yet'}</p>; }
function App() {
  const [p, setP] = useState(null); load = setP;
  return (
    <Suspense fallback={<p id="fallback">Loading...</p>}>
      <input id="inside" ref={ref} />
      <Results p={p} />
    </Suspense>
  );
}
window.__done = (async () => {
  await mount(<App />);
  const first = $('inside');
  snap('before', 'inside', ref);
  const d = deferred();
  startTransition(() => load(d.promise)); await sleep(800);
  say(`fallback in DOM: ${!!$('fallback')}   #results says: ${$('results').textContent}`);
  snap('still pending', 'inside', ref, first);
  d.resolve('3 results'); await sleep(1200);
  say(`#results says: ${$('results').textContent}`);
  snap('resolved', 'inside', ref, first);
  return out;
})();
