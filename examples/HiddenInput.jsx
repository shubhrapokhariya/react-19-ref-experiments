import { Activity, useRef, useState } from "react";

export default function HiddenInput() {
  const inputRef = useRef(null);
  const [mode, setMode] = useState("visible");

  return (
    <>
      <button onClick={() => setMode(mode === "visible" ? "hidden" : "visible")}>
        Toggle Activity
      </button>
      <button
        onClick={() => console.log("ref.current is null:", inputRef.current === null)}
      >
        Log ref
      </button>
      <Activity mode={mode}>
        <input ref={inputRef} />
      </Activity>
    </>
  );
}
