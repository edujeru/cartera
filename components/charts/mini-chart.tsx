"use client";

import { useEffect, useRef } from "react";
import { createChart, LineSeries } from "lightweight-charts";

export function MiniChart() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const chart = createChart(containerRef.current, {
      height: 260,
      layout: { background: { color: "transparent" }, textColor: "#64748b" },
      grid: { vertLines: { color: "#e2e8f0" }, horzLines: { color: "#e2e8f0" } },
    });

    const lineSeries = chart.addSeries(LineSeries, { color: "#2563eb", lineWidth: 2 });
    lineSeries.setData([
      { time: "2026-04-10", value: 170 },
      { time: "2026-04-11", value: 173 },
      { time: "2026-04-12", value: 168 },
      { time: "2026-04-13", value: 176 },
      { time: "2026-04-14", value: 178 },
      { time: "2026-04-15", value: 180 },
    ]);
    chart.timeScale().fitContent();

    return () => chart.remove();
  }, []);

  return <div ref={containerRef} className="w-full" />;
}
