"use client";

import mermaid from "mermaid";
import { useEffect, useRef } from "react";

export default function DiagramViewer({ chart }: { chart: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chart || !ref.current) return;

    mermaid.initialize({ startOnLoad: false });

    const renderDiagram = async () => {
      try {
        const { svg } = await mermaid.render(
          `mermaid-${Date.now()}`, // unique id every time
          chart
        );
        ref.current!.innerHTML = svg;
      } catch (err) {
        console.error("Mermaid render error:", err);
      }
    };

    renderDiagram();
  }, [chart]);

  return <div ref={ref} />;
}