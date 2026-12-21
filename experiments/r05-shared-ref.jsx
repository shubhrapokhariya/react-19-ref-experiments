// Q: two inputs share one ref object and one of them unmounts. Can ref.current be null
//    while the other input is mounted AND visible on screen?
import { createRef, useState } from 'react';
import { mount, out, sleep, snap } from './h.js';
const ref = createRef();
let setShow;
function App() {
  const [show, s] = useState(false); setShow = s;
  return (<>
    <input id="main" ref={ref} />
    {show && <input id="popup" ref={ref} />}
  </>);
}
window.__done = (async () => {
  await mount(<App />);
  snap('only #main mounted', 'main', ref);
  setShow(true); await sleep();
  snap('#popup opened', 'main', ref);
  setShow(false); await sleep();
  snap('#popup closed', 'main', ref);
  return out;
})();
