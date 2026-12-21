// Q: examples/InlineRefNoCleanup.jsx. An inline ref callback with NO cleanup. What is it called with on an unrelated re-render?
import { mount, out, flush, sleep, byText, captureLog, fresh } from './h.js';
import InlineRefNoCleanup from '../examples/InlineRefNoCleanup.jsx';
window.__done = (async () => {
  captureLog();
  const root = await fresh(<InlineRefNoCleanup />); flush('mount               ');
  byText('Re-render').click(); await sleep(); flush('unrelated re-render ');
  byText('Re-render').click(); await sleep(); flush('and another         ');
  root.unmount(); await sleep(); flush('unmount             ');
  return out;
})();
