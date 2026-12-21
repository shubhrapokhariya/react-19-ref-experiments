// Q: which of the three callback refs from r17 does TypeScript accept with the React 19 types?
// This file is type-checked, not run. run.mjs reports the diagnostics per line.
const map = new Map<string, HTMLLIElement | null>();
const id = 'a';

export const implicitReturn = <li ref={(n) => map.set(id, n)} />;
export const blockBody = <li ref={(n) => { map.set(id, n); }} />;
export const withCleanup = <li ref={(n) => { map.set(id, n); return () => { map.delete(id); }; }} />;
export const withConciseCleanup = <li ref={(n) => { map.set(id, n); return () => map.delete(id); }} />;
