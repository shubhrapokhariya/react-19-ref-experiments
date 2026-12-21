// Q: the update is inside an async startTransition, but it comes AFTER an await.
//    Does the ref stay? Compare with re-wrapping the update in a second startTransition.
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
async function run(label, update) {
  say(label);
  const d = deferred();
  startTransition(async () => {
    await sleep(100);
    update(d.promise);
  });
  await sleep(1000);
  say(`  fallback in DOM: ${!!$('fallback')}`);
  snap('  while data is loading', 'inside', ref);
  d.resolve(label); await sleep(1500);
  snap('  after data arrives', 'inside', ref);
}
window.__done = (async () => {
  let root = await mount(<App />);
  await run('await fetchSomething(); setP(promise)', (p) => load(p));
  root.unmount(); document.body.innerHTML = '';
  root = await mount(<App />);
  await run('await fetchSomething(); startTransition(() => setP(promise))', (p) => startTransition(() => load(p)));
  return out;
})();
