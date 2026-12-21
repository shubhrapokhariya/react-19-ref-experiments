import { useRef, useState } from "react";

export default function SharedRef() {
  const searchRef = useRef(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  return (
    <>
      <input ref={searchRef} placeholder="Page search" />
      <button onClick={() => setPaletteOpen(!paletteOpen)}>Toggle palette</button>
      <button
        onClick={() => console.log("ref.current is null:", searchRef.current === null)}
      >
        Log ref
      </button>
      {paletteOpen && <input ref={searchRef} placeholder="Palette search" />}
    </>
  );
}
