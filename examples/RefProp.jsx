import { useEffect, useRef } from "react";

function DropsRef({ placeholder }) {
  return <input placeholder={placeholder} />;
}

function PassesRef({ placeholder, ref }) {
  return <input placeholder={placeholder} ref={ref} />;
}

export default function Form() {
  const dropsRef = useRef(null);
  const passesRef = useRef(null);

  useEffect(() => {
    console.log("DropsRef:", dropsRef.current === null ? "null" : "input");
    console.log("PassesRef:", passesRef.current === null ? "null" : "input");
  }, []);

  return (
    <>
      <DropsRef ref={dropsRef} placeholder="Drops the ref" />
      <PassesRef ref={passesRef} placeholder="Passes the ref" />
    </>
  );
}
