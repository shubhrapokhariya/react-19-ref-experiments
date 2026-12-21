// Q: setOpen(true) and then read the ref on the next line of the same click handler. What is it?
import { createRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { mount, out, say, sleep, $ } from './h.js';
const ref = createRef();
const show = () => (ref.current ? `<input id="${ref.current.id}">` : 'null');
function App() {
  const [open, setOpen] = useState(false);
  return (<>
    <button id="plain" onClick={() => {
      setOpen(true);
      say(`right after setOpen(true):              ref.current = ${show()}`);
      setTimeout(() => say(`same click, one timeout later:          ref.current = ${show()}`), 100);
    }}>plain</button>
    <button id="sync" onClick={() => {
      flushSync(() => setOpen(true));
      say(`right after flushSync(setOpen(true)):   ref.current = ${show()}`);
    }}>flushSync</button>
    <button id="close" onClick={() => setOpen(false)}>close</button>
    {open && <input id="field" ref={ref} />}
  </>);
}
window.__done = (async () => {
  await mount(<App />);
  $('plain').click(); await sleep();
  $('close').click(); await sleep();
  $('sync').click(); await sleep();
  return out;
})();
