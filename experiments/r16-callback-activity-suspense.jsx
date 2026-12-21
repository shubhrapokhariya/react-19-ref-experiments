// Q: does a STABLE callback ref get cleaned up when nothing unmounts: Activity hide, and Suspense fallback?
import { Activity, Suspense, use, useCallback, useState } from 'react';
import { mount, out, log, flush, sleep, deferred } from './h.js';
let setMode, load;
function Results({ p }) { return <p>{p ? use(p) : 'no results yet'}</p>; }
function App() {
  const [mode, m] = useState('visible'); setMode = m;
  const [p, l] = useState(null); load = l;
  const ref = useCallback((node) => {
    log('attach');
    return () => log('cleanup');
  }, []);
  return (
    <Activity mode={mode}>
      <Suspense fallback={<p>Loading...</p>}>
        <input ref={ref} />
        <Results p={p} />
      </Suspense>
    </Activity>
  );
}
window.__done = (async () => {
  await mount(<App />); flush('mount             ');
  setMode('hidden'); await sleep(); flush('Activity hidden   ');
  setMode('visible'); await sleep(); flush('Activity visible  ');
  const d = deferred();
  load(d.promise); await sleep(800); flush('fallback shows    ');
  d.resolve('done'); await sleep(1200); flush('content revealed  ');
  return out;
})();
