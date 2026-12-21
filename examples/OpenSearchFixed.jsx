import { useRef, useState } from "react";
import { flushSync } from "react-dom";

export default function OpenSearch() {
  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);

  function openSearch() {
    flushSync(() => setOpen(true));
    console.log("right after setOpen:", inputRef.current === null ? "null" : "input");
    inputRef.current?.focus();
  }

  return (
    <>
      <button onClick={openSearch}>Open search</button>
      {open && <input ref={inputRef} />}
    </>
  );
}
