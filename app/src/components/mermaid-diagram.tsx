"use client";

import { useEffect, useRef, useState } from "react";

export default function MermaidDiagram({
  chart,
  className = "",
}: {
  chart: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const mermaid = (await import("mermaid")).default;
      mermaid.initialize({
        startOnLoad: false,
        theme: "base",
        fontFamily: "Inter, sans-serif",
        flowchart: { curve: "basis", padding: 24, nodeSpacing: 40, rankSpacing: 50 },
        themeVariables: {
          fontSize: "13px",
          primaryColor: "#ede9fe",
          primaryBorderColor: "#a78bfa",
          primaryTextColor: "#18181b",
          lineColor: "#a78bfa",
          secondaryColor: "#dbeafe",
          secondaryBorderColor: "#93c5fd",
          tertiaryColor: "#dcfce7",
          tertiaryBorderColor: "#86efac",
          mainBkg: "#ede9fe",
          nodeBorder: "#a78bfa",
          clusterBkg: "#f8fafc",
          clusterBorder: "#e2e8f0",
          edgeLabelBackground: "#ffffff",
          nodeTextColor: "#18181b",
        },
      });
      const id = `mermaid-${Math.random().toString(36).slice(2, 9)}`;
      const { svg: rendered } = await mermaid.render(id, chart);
      if (!cancelled) setSvg(rendered);
    })();
    return () => {
      cancelled = true;
    };
  }, [chart]);

  return (
    <div
      ref={ref}
      className={className}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
