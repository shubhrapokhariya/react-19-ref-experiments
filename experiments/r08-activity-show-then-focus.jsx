// Q: the input already exists inside a hidden <Activity>. Show it and focus it in the same
//    click handler. Does `ref.current?.focus()` work?
import { Activity, createRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { mount, out, say, sleep, $ } from './h.js';
const ref = createRef();
function App() {
  const [mode, setMode] = useState('hidden');
  const state = () => `ref.current is ${ref.current ? 'the input' : 'null'}, input exists: ${!!$('field')}`;
  return (<>
    <button id="plain" onClick={() => {
      setMode('visible');
      say(`setMode('visible'), next line:            ${state()}`);
      ref.current?.focus();
    }}>plain</button>
    <button id="sync" onClick={() => {
      flushSync(() => setMode('visible'));
      say(`flushSync(() => setMode('visible')):      ${state()}`);
      ref.current?.focus();
    }}>flushSync</button>
    <button id="close" onClick={() => setMode('hidden')}>close</button>
    <Activity mode={mode}><input id="field" ref={ref} /></Activity>
  </>);
}
window.__done = (async () => {
  await mount(<App />);
  $('plain').click(); await sleep();
  say(`  -> input focused: ${document.activeElement === $('field')}`);
  $('close').click(); await sleep();
  $('sync').click(); await sleep();
  say(`  -> input focused: ${document.activeElement === $('field')}`);
  return out;
})();
