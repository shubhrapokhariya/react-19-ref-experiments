// Q: examples/StableRef.jsx. The same callback wrapped in useCallback.
import { mount, out, flush, sleep, byText, captureLog, fresh } from './h.js';
import StableRef from '../examples/StableRef.jsx';
window.__done = (async () => {
  captureLog();
  const root = await fresh(<StableRef />); flush('mount               ');
  byText('Re-render').click(); await sleep(); flush('unrelated re-render ');
  byText('Re-render').click(); await sleep(); flush('and another         ');
  root.unmount(); await sleep(); flush('unmount             ');
  return out;
})();
