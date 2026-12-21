import { useState } from "react";

export default function InlineRefNoCleanup() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>Re-render ({count})</button>
      <input
        ref={(node) => {
          console.log(node === null ? "called with null" : "called with the input");
        }}
      />
    </>
  );
}
