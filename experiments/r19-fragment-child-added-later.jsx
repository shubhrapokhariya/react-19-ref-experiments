// Q: examples/FragmentObserver.jsx calls observeUsing once, in an effect that never re-runs.
//    A card is added later, then one is removed. What does the real IntersectionObserver do?
import { mount, out, say, sleep, byText, fresh } from './h.js';
import Feed from '../examples/FragmentObserver.jsx';
const observed = [], unobserved = [];
const proto = IntersectionObserver.prototype;
const realObserve = proto.observe, realUnobserve = proto.unobserve;
proto.observe = function (el) { observed.push(el.id); return realObserve.call(this, el); };
proto.unobserve = function (el) { unobserved.push(el.id); return realUnobserve.call(this, el); };
const seen = () => document.getElementById('seen').textContent;
window.__done = (async () => {
  await fresh(<Feed />);
  say(`after mount:        ${seen()}`);
  observed.length = 0;
  byText('Add card').click(); await sleep(800);
  say(`after Add card:     ${seen()}   | observe() called for: ${[...new Set(observed)].join(', ') || '(nothing)'}`);
  unobserved.length = 0;
  byText('Remove first').click(); await sleep(800);
  say(`after Remove first: unobserve() called for: ${[...new Set(unobserved)].join(', ') || '(nothing)'}`);
  return out;
})();
