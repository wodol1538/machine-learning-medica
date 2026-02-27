import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

export function NormalDistributionPlot() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const margin = { top: 20, right: 30, bottom: 40, left: 40 };
    const width = 400 - margin.left - margin.right;
    const height = 250 - margin.top - margin.bottom;

    d3.select(svgRef.current).selectAll("*").remove();

    const svg = d3.select(svgRef.current)
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const x = d3.scaleLinear().domain([-4, 4]).range([0, width]);
    const y = d3.scaleLinear().domain([0, 0.45]).range([height, 0]);

    const line = d3.line<[number, number]>()
      .x(d => x(d[0]))
      .y(d => y(d[1]))
      .curve(d3.curveBasis);

    const data: [number, number][] = [];
    for (let i = -4; i <= 4; i += 0.1) {
      const val = (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * i * i);
      data.push([i, val]);
    }

    svg.append("path")
      .datum(data)
      .attr("fill", "rgba(79, 70, 229, 0.1)")
      .attr("stroke", "#4f46e5")
      .attr("stroke-width", 2)
      .attr("d", d3.area<[number, number]>()
        .x(d => x(d[0]))
        .y0(height)
        .y1(d => y(d[1]))
        .curve(d3.curveBasis) as any
      );

    svg.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x).ticks(5));

    svg.append("text")
      .attr("x", width / 2)
      .attr("y", height + 35)
      .attr("text-anchor", "middle")
      .attr("font-size", "10px")
      .text("Standard Deviations (σ)");

  }, []);

  return (
    <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
      <h4 className="text-sm font-semibold mb-2 text-slate-700">Normal Distribution (Bell Curve)</h4>
      <svg ref={svgRef}></svg>
      <p className="text-[10px] text-slate-500 mt-2 italic">Commonly seen in clinical metrics like height or blood pressure.</p>
    </div>
  );
}

export function MatrixVisualization() {
  return (
    <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
      <h4 className="text-sm font-semibold mb-4 text-slate-700">Medical Data Matrix</h4>
      <div className="grid grid-cols-4 gap-1 font-mono text-[10px]">
        {[...Array(16)].map((_, i) => (
          <div key={i} className="h-8 w-8 flex items-center justify-center bg-indigo-50 border border-indigo-100 rounded text-indigo-700">
            {Math.floor(Math.random() * 255)}
          </div>
        ))}
      </div>
      <div className="mt-4 space-y-1">
        <div className="flex items-center gap-2 text-[10px] text-slate-500">
          <div className="w-2 h-2 bg-indigo-200 rounded-full"></div>
          <span>Rows: Individual Patients</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-slate-500">
          <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
          <span>Columns: Clinical Features</span>
        </div>
      </div>
    </div>
  );
}
