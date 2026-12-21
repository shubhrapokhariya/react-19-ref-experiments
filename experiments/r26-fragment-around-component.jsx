// Q: examples/FragmentAroundComponent.jsx. A component that never forwards a ref, wrapped in <Fragment ref>.
//    Can the parent still focus its input, which is nested inside a <label>?
import { out, say, sleep, byText, fresh } from './h.js';
import FocusLibraryInput from '../examples/FragmentAroundComponent.jsx';
window.__done = (async () => {
  await fresh(<FocusLibraryInput />);
  const input = document.querySelector('input');
  say(`input's parent element: <${input.parentElement.tagName.toLowerCase()}> (the first-level DOM child of the Fragment)`);
  say(`before click: input focused: ${document.activeElement === input}`);
  byText('Focus it').click(); await sleep();
  say(`after fragmentRef.current.focus(): input focused: ${document.activeElement === input}`);
  return out;
})();
