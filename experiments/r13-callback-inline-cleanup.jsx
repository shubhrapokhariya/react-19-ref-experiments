// Q: examples/InlineRef.jsx. An inline ref callback that returns a cleanup. What runs on an unrelated re-render?
import { mount, out, flush, sleep, byText, captureLog, fresh } from './h.js';
import InlineRef from '../examples/InlineRef.jsx';
window.__done = (async () => {
  captureLog();
  const root = await fresh(<InlineRef />); flush('mount               ');
  byText('Re-render').click(); await sleep(); flush('unrelated re-render ');
  byText('Re-render').click(); await sleep(); flush('and another         ');
  root.unmount(); await sleep(); flush('unmount             ');
  return out;
})();
