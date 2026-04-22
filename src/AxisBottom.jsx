import React from "react";

const TICK_LENGTH = 6;

export const AxisBottom = ({ xScale, pixelsPerTick, label, height }) => {
  const range = xScale.range();
  const width = range[1] - range[0];
  const numberOfTicksTarget = Math.floor(width / pixelsPerTick);

  return (
    <>
      <line
        x1={range[0]}
        y1={0}
        x2={range[1]}
        y2={0}
        stroke="black"
        fill="none"
      />
      {xScale
        .ticks(numberOfTicksTarget)
        .filter((value) => value !== 0)
        .map((value) => (
          <g key={value} transform={`translate(${xScale(value)}, 0)`}>
            <line y2={TICK_LENGTH} stroke="#999" />
            <line
              y1={0}
              y2={-height}
              stroke="#999"
              strokeWidth={1}
              opacity={0.3}
            />
            <text
              style={{
                fontSize: "14px",
                textAnchor: "middle",
                transform: "translateY(20px)",
                fill: "#999",
              }}
            >
              {value.toLocaleString()}
            </text>
          </g>
        ))}

      {/* Axis title */}
      {label && (
        <text
          x={width / 2}
          y={45}
          fontSize={16}
          textAnchor="middle"
          fontWeight="bold"
        >
          {label}
        </text>
      )}
    </>
  );
};
