import React from "react";

const TICK_LENGTH = 6;

export const AxisLeft = ({ yScale, pixelsPerTick, label, width }) => {
  const range = yScale.range();
  const height = range[0] - range[1];
  const numberOfTicksTarget = Math.floor(height / pixelsPerTick);

  return (
    <>
      <path
        d={["M", 0, range[0], "L", 0, range[1]].join(" ")}
        fill="none"
        stroke="black"
      />
      {yScale
        .ticks(numberOfTicksTarget)
        .filter((value) => value !== 35)
        .map((value) => (
          <g key={value} transform={`translate(0, ${yScale(value)})`}>
            <line
              x1={0}
              x2={width}
              stroke="#999"
              strokeWidth={1}
              opacity={0.3}
            />
            <line x2={-TICK_LENGTH} stroke="#999" />
            <text
              style={{
                fontSize: "14px",
                textAnchor: "middle",
                transform: "translateX(-20px)",
                fill: "#999",
              }}
            >
              {value}
            </text>
          </g>
        ))}

      {/* Axis title — rotated 90° */}
      {label && (
        <text
          x={-height / 2}
          y={-45}
          fontSize={16}
          textAnchor="middle"
          transform="rotate(-90)"
          fontWeight="bold"
        >
          {label}
        </text>
      )}
    </>
  );
};
