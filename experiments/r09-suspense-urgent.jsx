// Q: content is already on screen. A sibling suspends on a normal (non-Transition) update.
//    What happens to a ref inside the boundary, and to a ref outside it?
import { Suspense, createRef, use, useState } from 'react';
import { mount, out, say, sleep, snap, deferred, $ } from './h.js';
const inside = createRef(), outside = createRef();
let load;
function Results({ p }) { return <p id="results">{p ? use(p) : 'no results yet'}</p>; }
function App() {
  const [p, setP] = useState(null); load = setP;
  return (<>
    <input id="outside" ref={outside} />
    <Suspense fallback={<p id="fallback">Loading...</p>}>
      <input id="inside" ref={inside} />
      <Results p={p} />
    </Suspense>
  </>);
}
window.__done = (async () => {
  await mount(<App />);
  const first = $('inside');
  first.value = 'half a sentence';
  snap('before, inside', 'inside', inside);
  snap('before, outside', 'outside', outside);
  const d = deferred();
  load(d.promise); await sleep(800);
  say(`fallback in DOM: ${!!$('fallback')}`);
  snap('suspended, inside', 'inside', inside, first);
  snap('suspended, outside', 'outside', outside);
  say(`style attribute on the inside input: ${$('inside').getAttribute('style')}`);
  d.resolve('3 results'); await sleep(1200);
  say(`fallback in DOM: ${!!$('fallback')}`);
  snap('revealed, inside', 'inside', inside, first);
  say(`input value after all that: ${$('inside').value}`);
  return out;
})();
