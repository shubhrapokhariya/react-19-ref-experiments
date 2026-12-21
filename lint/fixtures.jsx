// Fixtures for lint/check.mjs. Each component is one case. Not meant to run.
import { useEffect, useRef } from "react";

// 1. DOM ref read inside an effect cleanup.
export function CleanupReadsDomRef() {
  const ref = useRef(null);
  useEffect(() => {
    return () => {
      ref.current.pause();
    };
  }, []);
  return <video ref={ref} />;
}

// 2. Same cleanup, but the node is copied to a variable inside the effect.
export function CleanupCopiesNode() {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    return () => {
      node.pause();
    };
  }, []);
  return <video ref={ref} />;
}

// 3. A plain value ref (not a DOM ref) read inside an effect cleanup.
export function CleanupReadsPlainRef() {
  const ref = useRef(0);
  useEffect(() => {
    return () => {
      console.log(ref.current);
    };
  }, []);
  return null;
}

// 4. One-time lazy initialization during render.
export function LazyInit() {
  const ref = useRef(null);
  if (ref.current === null) {
    ref.current = new Map();
  }
  return <p>ready</p>;
}

// 5. A plain read of ref.current during render.
export function RenderRead() {
  const ref = useRef(null);
  const value = ref.current;
  return <p>{String(value)}</p>;
}
