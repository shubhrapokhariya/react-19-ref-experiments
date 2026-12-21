// Q: the production example. Save validates two tabs inside <Activity> and focuses the first invalid field.
//    Four versions of examples/Settings*.jsx, driven by clicks.
import { out, say, sleep, byText, type, fresh } from './h.js';
import Broken from '../examples/SettingsBroken.jsx';
import Fixed from '../examples/SettingsFixed.jsx';
import Effect from '../examples/SettingsEffect.jsx';
import EffectString from '../examples/SettingsEffectString.jsx';
const inputs = () => [...document.querySelectorAll('input')]; // [email, card]
const focused = () => ['email', 'card'][inputs().indexOf(document.activeElement)] ?? 'nothing';
const save = async () => { document.activeElement?.blur?.(); byText('Save').click(); await sleep(400); };
window.__done = (async () => {
  for (const [label, V] of [
    ['SettingsBroken       (setTab, then focus)', Broken],
    ['SettingsFixed        (flushSync, then focus)', Fixed],
    ['SettingsEffect       (effect, new object per Save)', Effect],
    ['SettingsEffectString (effect, string state)', EffectString],
  ]) {
    await fresh(<V />);
    say(label);
    await save();
    say(`  1. On Profile, email invalid, Save:           focus: ${focused()}`);
    byText('Billing').click(); await sleep(); await save();
    say(`  2. On Billing, email invalid, Save:           Profile shown: ${inputs()[0].checkVisibility()}, focus: ${focused()}`);
    byText('Billing').click(); await sleep(); await save();
    say(`  3. Same again:                                Profile shown: ${inputs()[0].checkVisibility()}, focus: ${focused()}`);
    type(inputs()[0], 'a@b.co'); await sleep(100);
    await save();
    say(`  4. Valid email, card invalid, Save on Profile: Billing shown: ${inputs()[1].checkVisibility()}, focus: ${focused()}`);
  }
  return out;
})();
