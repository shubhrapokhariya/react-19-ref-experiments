import { Fragment, useEffect, useRef, useState } from "react";

export default function Feed() {
  const [ids, setIds] = useState([1, 2]);
  const [seen, setSeen] = useState([]);
  const fragmentRef = useRef(null);

  useEffect(() => {
    const fragment = fragmentRef.current;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).map((e) => e.target.id);
      if (visible.length) setSeen((prev) => [...new Set([...prev, ...visible])]);
    });
    fragment.observeUsing(observer);
    return () => {
      fragment.unobserveUsing(observer);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <button onClick={() => setIds([...ids, ids.length + 1])}>Add card</button>
      <button onClick={() => setIds(ids.slice(1))}>Remove first</button>
      <p id="seen">Seen: {seen.join(", ")}</p>
      <Fragment ref={fragmentRef}>
        {ids.map((id) => (
          <div key={id} id={`card-${id}`} style={{ height: 40 }}>
            Card {id}
          </div>
        ))}
      </Fragment>
    </>
  );
}
