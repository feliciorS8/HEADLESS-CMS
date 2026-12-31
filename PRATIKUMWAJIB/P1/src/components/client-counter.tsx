"use client";

import { useEffect, useState } from "react";

export function ClientCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("[CLIENT] ClientCounter mounted");
  }, []);

  return (
    <div className="counter-panel">
      <div>
        <span className="counter-label">CLIENT COUNTER</span>
        <p aria-live="polite" className="counter-value">{count}</p>
      </div>
      <button
        className="button button-primary"
        onClick={() => setCount((value) => value + 1)}
      >
        Increment <span aria-hidden="true">+</span>
      </button>
    </div>
  );
}
