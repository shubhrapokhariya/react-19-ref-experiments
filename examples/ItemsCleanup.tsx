import { useRef, useState } from "react";

export default function Items() {
  const nodes = useRef(new Map<string, HTMLLIElement | null>());
  const [ids, setIds] = useState(["a", "b", "c"]);

  return (
    <>
      <ul>
        {ids.map((id) => (
          <li
            key={id}
            ref={(node) => {
              nodes.current.set(id, node);
              return () => {
                nodes.current.delete(id);
              };
            }}
          >
            {id}
          </li>
        ))}
      </ul>
      <button onClick={() => setIds(["a", "c"])}>Remove b</button>
      <button
        onClick={() =>
          console.log(
            [...nodes.current].map(([id, node]) => `${id}:${node ? "li" : "null"}`).join(" ")
          )
        }
      >
        Log map
      </button>
    </>
  );
}
