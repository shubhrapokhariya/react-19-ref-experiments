// Positive control for the runner. It triggers a React development warning (missing key) and a plain
// console.warn on purpose, so the results file shows that the runner does report console output.
// The [console] lines under this file are expected. Every other experiment should print `[console] none`.
import { mount, out, say } from './h.js';
window.__done = (async () => {
  await mount(<ul>{[1, 2].map((x) => <li>{x}</li>)}</ul>);
  console.warn('plain warn control');
  say('control ran');
  return out;
})();
