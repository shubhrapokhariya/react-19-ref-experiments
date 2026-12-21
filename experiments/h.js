import { StrictMode, createElement } from 'react';
import { createRoot } from 'react-dom/client';

export const sleep = (ms = 400) => new Promise((r) => setTimeout(r, ms));
export const out = [];
export const say = (s) => out.push(s);
export const events = [];
export const log = (e) => events.push(e);
export const flush = (label) => { say(`${label}: ${events.length ? events.join(' -> ') : '(nothing)'}`); events.length = 0; };

export async function mount(element) {
  const c = document.createElement('div');
  document.body.appendChild(c);
  const root = createRoot(c);
  root.render(window.__STRICT ? createElement(StrictMode, null, element) : element);
  await sleep();
  return root;
}

export const $ = (id) => document.getElementById(id);
const name = (n) => (n == null ? String(n) : `<${n.tagName.toLowerCase()} id="${n.id}">`);
// One line, four separate facts: in the DOM? on screen? what does the ref hold? same node as before?
export function snap(label, id, ref, before) {
  const el = $(id);
  let s = `${label.padEnd(28)} connected: ${String(!!el?.isConnected).padEnd(5)}  visible: ${String(!!el?.checkVisibility()).padEnd(5)}  ref.current: ${name(ref.current)}`;
  if (before) s += `  same node: ${el === before}`;
  say(s);
}

export function deferred() {
  let resolve;
  const promise = new Promise((r) => { resolve = r; });
  return { promise, resolve };
}

// Route console.log into `events`, so the article's own console.log lines can be read back.
export function captureLog() {
  console.log = (...args) => { events.push(args.map(String).join(' ')); };
}
export const byText = (text) =>
  [...document.querySelectorAll('button')].find((b) => b.textContent.trim().startsWith(text));
// Type into a React-controlled input the way a browser would: native setter + input event.
export function type(el, value) {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, value);
  el.dispatchEvent(new Event('input', { bubbles: true }));
}
let current;
// Unmount whatever the previous script mounted, then mount `element` fresh.
export async function fresh(element) {
  if (current) current.unmount();
  document.body.innerHTML = '';
  events.length = 0;
  current = await mount(element);
  return current;
}
