// Q: examples/Items*.tsx. A Map filled by ref callbacks, then one item unmounts. What is left in the Map?
//    Three ways to write the callback. r22 type-checks the same three files.
import { mount, out, say, flush, sleep, byText, captureLog, fresh } from './h.js';
import Implicit from '../examples/ItemsImplicit.tsx';
import Braces from '../examples/ItemsBraces.tsx';
import Cleanup from '../examples/ItemsCleanup.tsx';
window.__done = (async () => {
  captureLog();
  for (const [label, Component] of [
    ['ref={(node) => nodes.current.set(id, node)}   (ItemsImplicit)', Implicit],
    ['ref={(node) => { nodes.current.set(id, node); }}   (ItemsBraces)', Braces],
    ['ref={(node) => { set; return () => { delete } }}   (ItemsCleanup)', Cleanup],
  ]) {
    await fresh(<Component />);
    say(label);
    byText('Log map').click(); flush('  3 items mounted');
    byText('Remove b').click(); await sleep();
    byText('Log map').click(); flush('  after Remove b ');
  }
  return out;
})();
