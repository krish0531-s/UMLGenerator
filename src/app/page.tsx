"use client";

import { useState } from "react";
import CodeEditor from "@/components/CodeEditor";
import DiagramViewer from "@/components/DiagramViewer";

export default function Home() {
  const [code, setCode] = useState(`class Book {
public:
    int id;
    void issue();
};`);

  const [diagram, setDiagram] = useState("");

  const generate = async () => {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ code }),
    });

    const data = await res.json();
    setDiagram(data.diagram);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>UML Generator</h1>

      <CodeEditor value={code} onChange={(val: string) => setCode(val)} />

      <button onClick={generate} style={{ marginTop: "10px" }}>
        Generate UML
      </button>

      <DiagramViewer chart={diagram} />
    </div>
  );
}