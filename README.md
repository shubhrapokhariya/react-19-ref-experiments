# React 19 refs experiments

The test code behind Part 9 of the React 19 Deep Dive series on shubhra.dev: why `ref.current` is `null`, including when the element is still in the DOM.

The committed results were produced with React 19.3.1 and react-dom 19.3.1, in headless Chromium driven by Playwright 1.63.0, and TypeScript 5.9.3 with `@types/react` 19.3.4. The first line of `results/run-chromium.txt` records the exact Chromium version of that run.

## Run it

Requires **Node 20 or newer** (Playwright 1.63 needs it). Check with `node -v`.

```bash
npm ci
npm run browser   # downloads Chromium for Playwright (first time only)
npm run all       # every experiment, writes results/run-chromium.txt (a few minutes)
npm run all r06   # one experiment, prints only
npm run lint-check  # ESLint check, no browser needed, writes results/lint-check.txt
```

## How it measures

Every `.jsx` experiment is bundled with esbuild and run in a real Chromium page three times:

1. development build, wrapped in `<StrictMode>`
2. development build, no `<StrictMode>`
3. production build, no `<StrictMode>`

For DOM refs the output keeps four facts separate: is the element **connected** to the document, is it **visible** (`Element.checkVisibility()`), what does **`ref.current`** hold, and is it the **same node** as before (`===`). Callback refs log every attach and cleanup in order. `r22` and the `Items*.tsx` files are type-checked with TypeScript and `@types/react` 19, not run.

After every run the output shows `[console] none`, or the React warnings and errors the page printed. A clean run is therefore visible in the file, not just an absence of lines.

## The `examples/` folder

Every code block in the article that is a complete component is a file in `examples/`, and an experiment imports that exact file. What you copy from the article is what was tested. Blocks that show only a few changed lines are labelled as excerpts in the article.

`r01`, `r02`, `r04` to `r12`, `r20` and `r28` use small test components with a module-level `createRef`. `r21` uses `useRef` inside its component. `r24` repeats the main cases with the article's components, which use `useRef` inside the component, and the results match.

## What each file shows

| File  | Question                                                                                  | Result                                                                                                                                   |
| ----- | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `r01` | Real unmount                                                                              | Element gone, ref `null`. Remounting gives a new node                                                                                    |
| `r02` | Read the ref on the line after `setOpen(true)`                                            | `null`. Set after `flushSync`                                                                                                            |
| `r03` | Read the ref during render                                                                | `null` on the first render. On later renders it holds the node from the previous commit, including when the node is about to be replaced |
| `r04` | Ref on a custom component                                                                 | `null` if the component drops it. Works with `{...props}`, `ref` as a prop, or `forwardRef`                                              |
| `r05` | Two inputs share one ref, one unmounts                                                    | `null` while the other input is mounted and visible                                                                                      |
| `r06` | `<Activity>` hidden, then shown                                                           | Connected, not visible, ref `null`. Same node and value back on show                                                                     |
| `r07` | `<Activity>` hidden from the first render                                                 | Element is created, ref is `null` until the first show                                                                                   |
| `r08` | Show an `<Activity>` and focus in the same handler                                        | Ref is `null` on the next line, focus doesn't happen. Works with `flushSync`                                                             |
| `r09` | Sibling suspends on a normal update                                                       | Ref inside the boundary `null`, ref outside untouched. Same node back on reveal                                                          |
| `r10` | Same, inside `startTransition`                                                            | No fallback, ref stays                                                                                                                   |
| `r11` | Same, but the update is after an `await` in an async `startTransition`                    | Fallback shows, ref `null`. Re-wrapping the update in `startTransition` keeps it                                                         |
| `r12` | Same, read through `useDeferredValue`                                                     | No fallback, ref stays                                                                                                                   |
| `r13` | Inline callback ref with cleanup, unrelated re-render                                     | Cleanup, then attach, on every re-render                                                                                                 |
| `r14` | Stable callback ref, unrelated re-render                                                  | Neither runs                                                                                                                             |
| `r15` | Inline callback ref without cleanup, unrelated re-render                                  | Called with `null`, then with the node                                                                                                   |
| `r16` | Stable callback ref, Activity hide and Suspense fallback                                  | Cleaned up on both, attached again on show and reveal                                                                                    |
| `r17` | A Map filled by ref callbacks, one item unmounts                                          | Key stays with value `null`, with or without the implicit return. Only a cleanup that deletes removes it                                 |
| `r18` | Stable callback ref on first mount                                                        | Once. In dev + Strict Mode: attach, cleanup, attach                                                                                      |
| `r19` | Fragment ref + `observeUsing`, card added later                                           | New card is observed with no extra call. Removed card is unobserved                                                                      |
| `r20` | Fragment ref with no children, and in a hidden Activity                                   | Set with zero children. `null` while hidden. Same instance back on show                                                                  |
| `r21` | `ref.current` inside effect cleanups                                                      | Still set in `useLayoutEffect` cleanup, `null` in `useEffect` cleanup, on both hide and unmount                                          |
| `r22` | What TypeScript accepts for the Map callbacks                                             | Rejects the implicit return, and rejects a cleanup written as `() => map.delete(id)`                                                     |
| `r23` | A settings form with tabs in `<Activity>`: Save focuses the first invalid field           | Plain `setTab` then `focus()` fails from another tab. `flushSync` works. An effect works only if the request changes every time          |
| `r24` | The article's own components                                                              | Same behavior as `r02`, `r04`, `r05`, `r06`, `r09`, `r10` and `r11`                                                                      |
| `r25` | Positive control for the console check                                                    | Triggers a React key warning and a `console.warn` on purpose. They show up under `r25`, so a clean run elsewhere means clean             |
| `r26` | Fragment ref around a component that drops `ref` (`examples/FragmentAroundComponent.jsx`) | `focus()` on the Fragment ref focuses the nested input                                                                                   |
| `r27` | `checkVisibility()` on `display: none`, `opacity: 0`, `visibility: hidden`. Plain DOM     | `false`, `true`, `true` without options. All `false` with the opacity and visibility options                                             |
| `r28` | Hide an Activity inside `startTransition`                                                 | Ref `null` while hidden, same node on show. A Transition does not keep it                                                                |

`results/run-chromium.txt` is a full run of `npm run all`.

## ESLint check

`npm run lint-check` lints `lint/fixtures.jsx` with `eslint` 9.39.5 and `eslint-plugin-react-hooks` 7.1.1 (`react-hooks/exhaustive-deps` set to `warn`, `react-hooks/refs` set to `error`) and writes `results/lint-check.txt`. It shows which rule fired on which case:

| Case                                                       | Result                        |
| ---------------------------------------------------------- | ----------------------------- |
| DOM ref read inside an effect cleanup                      | `exhaustive-deps` warns       |
| Same, with the node copied to a variable inside the effect | No report                     |
| Plain `useRef(0)` read inside an effect cleanup            | `exhaustive-deps` warns       |
| One-time lazy initialization in render                     | No report                     |
| Plain read of `ref.current` in render                      | `react-hooks/refs` reports it |

Rule behavior can change between plugin versions, so this is a result for these two versions only.

## Limits

- Headless Chromium only. No Firefox or Safari.
- Client rendering with `createRoot` only. No SSR, hydration, React Native or React Compiler.
- React 19.3.1 only. Nothing here is a claim about other versions.
- The scripts wait with timers for React to settle. A very slow machine could need longer waits.

MIT licensed.
