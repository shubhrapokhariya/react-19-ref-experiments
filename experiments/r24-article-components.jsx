// Q: do the article's own components (all useRef, not module-level createRef) behave like r02, r04, r06, r09 and r10?
import { out, say, sleep, byText, events, flush, captureLog, fresh } from './h.js';
import HiddenInput from '../examples/HiddenInput.jsx';
import SearchPanel from '../examples/SearchPanel.jsx';
import SearchPanelTransition from '../examples/SearchPanelTransition.jsx';
import SearchPanelAwait from '../examples/SearchPanelAwait.jsx';
import SearchPanelAwaitFixed from '../examples/SearchPanelAwaitFixed.jsx';
import OpenSearch from '../examples/OpenSearch.jsx';
import OpenSearchFixed from '../examples/OpenSearchFixed.jsx';
import RefProp from '../examples/RefProp.jsx';
import SharedRef from '../examples/SharedRef.jsx';
const input = () => document.querySelector('input');
const inputs = () => document.querySelectorAll('input');
const state = () => `connected: ${String(!!input()?.isConnected).padEnd(5)} visible: ${String(!!input()?.checkVisibility()).padEnd(5)}`;
const probe = () => { events.length = 0; byText('Log ref').click(); return events.join(' '); };
window.__done = (async () => {
  captureLog();
  say('HiddenInput.jsx');
  await fresh(<HiddenInput />);
  const first = input();
  say(`  visible       ${state()} ${probe()}`);
  byText('Toggle').click(); await sleep();
  say(`  hidden        ${state()} ${probe()}   same node: ${input() === first}`);
  byText('Toggle').click(); await sleep();
  say(`  shown again   ${state()} ${probe()}   same node: ${input() === first}`);

  for (const [name, C] of [['SearchPanel.jsx (plain setState)', SearchPanel], ['SearchPanelTransition.jsx (startTransition)', SearchPanelTransition], ['SearchPanelAwait.jsx (update after an await, not re-wrapped)', SearchPanelAwait], ['SearchPanelAwaitFixed.jsx (update after an await, wrapped again)', SearchPanelAwaitFixed]]) {
    say(name);
    await fresh(<C />);
    const node = input();
    say(`  before        ${state()} ${probe()}`);
    byText('Search').click(); await sleep(400);
    say(`  loading       ${state()} ${probe()}   fallback shown: ${document.body.textContent.includes('Loading...')}   same node: ${input() === node}`);
    await sleep(1600);
    say(`  resolved      ${state()} ${probe()}   fallback shown: ${document.body.textContent.includes('Loading...')}   same node: ${input() === node}   text: ${[...document.querySelectorAll('p')].map((p) => p.textContent).join('')}`);
  }

  for (const [name, C] of [['OpenSearch.jsx (setOpen, then focus)', OpenSearch], ['OpenSearchFixed.jsx (flushSync, then focus)', OpenSearchFixed]]) {
    say(name);
    await fresh(<C />);
    byText('Open search').click(); await sleep();
    say(`  ${events.join(' ')}   input focused: ${document.activeElement === input()}`);
  }

  say('SharedRef.jsx (page search input + palette input share one ref)');
  await fresh(<SharedRef />);
  const page = input();
  say(`  palette closed  page input: connected ${page.isConnected}, visible ${page.checkVisibility()}   ${probe()}`);
  byText('Toggle').click(); await sleep();
  say(`  palette open    inputs on page: ${inputs().length}   ${probe()}`);
  byText('Toggle').click(); await sleep();
  say(`  palette closed  page input: connected ${page.isConnected}, visible ${page.checkVisibility()}   ${probe()}`);

  say('RefProp.jsx');
  await fresh(<RefProp />);
  flush('  effect logs');
  return out;
})();
