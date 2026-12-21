import { useState } from "react";

export default function InlineRef() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>Re-render ({count})</button>
      <input
        ref={(node) => {
          console.log("attach", node.tagName);
          return () => {
            console.log("cleanup");
          };
        }}
      />
    </>
  );
}
