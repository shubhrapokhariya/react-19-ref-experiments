// Q: what does Element.checkVisibility() report for display:none, opacity:0 and visibility:hidden,
//    with no options, and with the opacity and visibility options turned on? Plain DOM, no React.
import { out, say } from './h.js';
const options = { opacityProperty: true, visibilityProperty: true, checkOpacity: true, checkVisibilityCSS: true };
window.__done = (async () => {
  for (const [label, css] of [['no styles', ''], ['display: none', 'display:none'], ['opacity: 0', 'opacity:0'], ['visibility: hidden', 'visibility:hidden']]) {
    const el = document.createElement('div');
    el.style.cssText = css; el.textContent = 'x';
    document.body.appendChild(el);
    say(`${label.padEnd(20)} checkVisibility(): ${String(el.checkVisibility()).padEnd(5)}  with options: ${el.checkVisibility(options)}`);
  }
  return out;
})();
