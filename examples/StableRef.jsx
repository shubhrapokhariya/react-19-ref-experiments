import { useCallback, useState } from "react";

export default function StableRef() {
  const [count, setCount] = useState(0);

  const setup = useCallback((node) => {
    console.log("attach", node.tagName);
    return () => {
      console.log("cleanup");
    };
  }, []);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>Re-render ({count})</button>
      <input ref={setup} />
    </>
  );
}
