import { Fragment, useRef } from "react";

// Pretend this comes from a library and never forwards a ref.
function LibraryInput({ placeholder }) {
  return (
    <label>
      Name
      <input placeholder={placeholder} />
    </label>
  );
}

export default function FocusLibraryInput() {
  const fragmentRef = useRef(null);

  return (
    <>
      <button onClick={() => fragmentRef.current.focus()}>Focus it</button>
      <Fragment ref={fragmentRef}>
        <LibraryInput placeholder="I never forward my ref" />
      </Fragment>
    </>
  );
}
