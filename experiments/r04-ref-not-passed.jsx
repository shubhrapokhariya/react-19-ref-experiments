// Q: which custom components actually get a DOM node into the parent's ref?
import { createRef, forwardRef } from 'react';
import { mount, out, snap } from './h.js';
const Drops = () => <input id="a" />;
const Spreads = (props) => <input id="b" {...props} />;
const Passes = ({ ref }) => <input id="c" ref={ref} />;
const Destructures = ({ placeholder }) => <input id="d" placeholder={placeholder} />;
const Old = forwardRef((props, ref) => <input id="e" ref={ref} />);
const r = [1, 2, 3, 4, 5].map(() => createRef());
window.__done = (async () => {
  await mount(<>
    <Drops ref={r[0]} /><Spreads ref={r[1]} /><Passes ref={r[2]} />
    <Destructures ref={r[3]} placeholder="x" /><Old ref={r[4]} />
  </>);
  snap('() => <input />', 'a', r[0]);
  snap('(props) => {...props}', 'b', r[1]);
  snap('({ ref }) => ref={ref}', 'c', r[2]);
  snap('({ placeholder }) => ...', 'd', r[3]);
  snap('forwardRef', 'e', r[4]);
  return out;
})();
