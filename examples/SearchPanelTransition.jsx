import { Suspense, startTransition, use, useRef, useState } from "react";

const fetchResults = (query) =>
  new Promise((resolve) =>
    setTimeout(() => resolve(`3 results for "${query}"`), 1500)
  );

function Results({ promise }) {
  return <p>{promise ? use(promise) : "No results yet"}</p>;
}

export default function SearchPanel() {
  const inputRef = useRef(null);
  const [promise, setPromise] = useState(null);

  return (
    <>
      <button
        onClick={() => console.log("ref.current is null:", inputRef.current === null)}
      >
        Log ref
      </button>
      <Suspense fallback={<p>Loading...</p>}>
        <input ref={inputRef} />
        <button
          onClick={() =>
            startTransition(() => {
              setPromise(fetchResults("refs"));
            })
          }
        >
          Search
        </button>
        <Results promise={promise} />
      </Suspense>
    </>
  );
}
