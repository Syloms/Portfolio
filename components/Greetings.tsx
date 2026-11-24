"use client";

import { useEffect, useState } from "react";

export default function Greeting() {
  const [text, setText] = useState("");

  useEffect(() => {
    const h = new Date().getHours();
    const g = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
    setText(g);
  }, []);

  return (
    <p className="mb-4 h-4 font-mono text-xs text-muted">
      <span className="text-teal">[ok]</span> {text && `${text}, visitor. session opened.`}
    </p>
  );
}