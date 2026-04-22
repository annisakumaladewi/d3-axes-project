import React, { useState } from "react";

export const Legend = ({
  colorScale,
  sizeScale,
  selectedContinents,
  toggleContinent,
  setSelectedContinents,
  maxPop,
  setMaxPop,
  maxPopValue,
  maxGdp,
  setMaxGdp,
  maxGdpValue,
  maxLifeExp,
  setMaxLifeExp,
  maxLifeExpValue,
  minLifeExp,
}) => {
  const continents = colorScale.domain();
  const popSizes = [10000000, 100000000, 500000000, 1000000000];
  const [hoveredPop, setHoveredPop] = useState(null);
  const [hoveredContinent, setHoveredContinent] = useState(null);

  const formatPop = (value) => {
    if (value >= 1000000000) return `${value / 1000000000}B`;
    return `${value / 1000000}M`;
  };

  return (
    <>
      <rect
        x={0}
        y={0}
        width={300}
        height={400}
        fill="white"
        stroke="black"
        strokeWidth={0.8}
      />

      {/* Population circles — clickable filter */}
      {popSizes
        .sort((a, b) => b - a)
        .map((value, i) => {
          const isSelected = maxPop === value;
          const isHovered = hoveredPop === value;
          return (
            <g
              key={i}
              transform={`translate(75, 135)`}
              onClick={() => setMaxPop(isSelected ? maxPopValue : value)}
              onMouseEnter={() => setHoveredPop(value)}
              onMouseLeave={() => setHoveredPop(null)}
              style={{ cursor: "pointer" }}
            >
              <circle
                cx={0}
                cy={-sizeScale(value)}
                r={sizeScale(value)}
                fill={isSelected || isHovered ? "#aaa" : "none"}
                fillOpacity={0.3}
                stroke={isSelected || isHovered ? "#aaa" : "black"}
                strokeWidth={0.8}
              />
              <text
                x={0}
                y={-sizeScale(value) * 2 - 5}
                fontSize={10}
                fill={isSelected || isHovered ? "#aaa" : "black"}
                textAnchor="middle"
              >
                {formatPop(value)}
              </text>
            </g>
          );
        })}

      {/* Continent toggles */}
      {continents.map((d, i) => {
        const isSelected = selectedContinents.includes(d);
        const isHovered = hoveredContinent === d;
        return (
          <g
            key={i}
            transform={`translate(170, ${i * 25 + 20})`}
            onClick={() => toggleContinent(d)}
            onMouseEnter={() => setHoveredContinent(d)}
            onMouseLeave={() => setHoveredContinent(null)}
            style={{ cursor: "pointer" }}
          >
            <circle
              cx={0}
              cy={0}
              r={8}
              fill={colorScale(d)}
              opacity={
                selectedContinents.length === 0 || isSelected ? 0.8 : 0.2
              }
              filter={
                isHovered ? "drop-shadow(0px 0px 4px rgba(0,0,0,0.5))" : "none"
              }
            />
            <text x={15} y={5} fontSize={12} fill="#333">
              {d}
            </text>
          </g>
        );
      })}

      {/* Divider */}
      <line
        x1={10}
        x2={280}
        y1={155}
        y2={155}
        stroke="black"
        strokeWidth={0.8}
      />

      {/* Sliders */}
      <foreignObject x={10} y={158} width={278} height={210}>
        <div
          xmlns="http://www.w3.org/1999/xhtml"
          style={{ padding: "8px", fontSize: "11px", color: "#555" }}
        >
          <p style={{ margin: "0 0 2px 0" }}>GDP per Capita</p>
          <p style={{ margin: "0 0 4px 0", color: "#999", fontSize: "10px" }}>
            0 – {Math.round(maxGdp / 1000)}K
          </p>
          <input
            type="range"
            min={0}
            max={maxGdpValue}
            value={maxGdp}
            onChange={(e) => setMaxGdp(+e.target.value)}
            style={{ width: "100%", marginBottom: "16px", accentColor: "#555" }}
          />

          <p style={{ margin: "0 0 2px 0" }}>Life Expectancy</p>
          <p style={{ margin: "0 0 4px 0", color: "#999", fontSize: "10px" }}>
            {Math.floor(minLifeExp)} – {Math.round(maxLifeExp)} years
          </p>
          <input
            type="range"
            min={minLifeExp}
            max={maxLifeExpValue}
            value={maxLifeExp}
            onChange={(e) => setMaxLifeExp(+e.target.value)}
            style={{ width: "100%", accentColor: "#555" }}
          />
        </div>
      </foreignObject>

      {/* Clear all button */}
      <g
        transform={`translate(150, 382)`}
        onClick={() => {
          setSelectedContinents([]);
          setMaxPop(maxPopValue);
          setMaxGdp(maxGdpValue);
          setMaxLifeExp(maxLifeExpValue);
        }}
        style={{ cursor: "pointer" }}
      >
        <rect
          x={-30}
          y={-14}
          width={60}
          height={18}
          fill="#f0f0f0"
          stroke="black"
          strokeWidth={0.8}
        />
        <text fontSize={11} fill="#555" textAnchor="middle">
          Clear all
        </text>
      </g>
    </>
  );
};
