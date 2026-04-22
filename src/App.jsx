import "./App.css";
import { data } from "./gapminder";
import { scaleLinear, max, min, scaleSqrt, scaleOrdinal } from "d3";
import { AxisBottom } from "./AxisBottom";
import { AxisLeft } from "./AxisLeft";
import { Legend } from "./Legend";
import { useState } from "react";

const MARGIN = { top: 35, right: 20, bottom: 60, left: 70 };
const width = 1000;
const height = 750;

const CONTINENT_COLORS = [
  "#e05c4b", // Asia
  "#5b8db8", // Europe
  "#7ab648", // Africa
  "#f0b429", // Americas
  "#9b72b0", // Oceania
];

export default function App() {
  const boundsWidth = width - MARGIN.left - MARGIN.right;
  const boundsHeight = height - MARGIN.top - MARGIN.bottom;

  const xScale = scaleLinear()
    .domain([0, max(data, (d) => d.gdpPercap)])
    .range([0, boundsWidth]);

  const yScale = scaleLinear()
    .domain([35, max(data, (d) => d.lifeExp)])
    .range([boundsHeight, 0]);

  const sizeScale = scaleSqrt()
    .domain([min(data, (d) => d.pop), max(data, (d) => d.pop)])
    .range([5, 60]);

  const colorScale = scaleOrdinal()
    .domain(data.map((d) => d.continent))
    .range(CONTINENT_COLORS);

  const [selectedContinents, setSelectedContinents] = useState([]);
  const [maxPop, setMaxPop] = useState(max(data, (d) => d.pop));
  const [maxGdp, setMaxGdp] = useState(max(data, (d) => d.gdpPercap));
  const [maxLifeExp, setMaxLifeExp] = useState(max(data, (d) => d.lifeExp));
  const [hoveredData, setHoveredData] = useState(null);

  const toggleContinent = (continent) => {
    setSelectedContinents((prev) =>
      prev.includes(continent)
        ? prev.filter((c) => c !== continent)
        : [...prev, continent],
    );
  };

  const filteredData = data.filter((d) => {
    const continentMatch =
      selectedContinents.length === 0 ||
      selectedContinents.includes(d.continent);
    const popMatch = d.pop <= maxPop;
    const gdpMatch = d.gdpPercap <= maxGdp;
    const lifeExpMatch = d.lifeExp <= maxLifeExp;
    return continentMatch && popMatch && gdpMatch && lifeExpMatch;
  });

  return (
    <div>
      <h2
        style={{
          textAlign: "left",
          marginLeft: MARGIN.left,
          marginTop: MARGIN.top,
          fontFamily: "'Libre Baskerville', serif",
          fontWeight: 1000,
          fontSize: "34px",
        }}
      >
        GDP per Capita vs Life Expectancy
      </h2>
      <p
        style={{
          textAlign: "left",
          marginLeft: MARGIN.left,
          fontSize: "14px",
          color: "#555",
          maxWidth: width - MARGIN.left - MARGIN.right,
        }}
      >
        The chart shows the relationship between GDP per capita (x-axis) and
        life expectancy (y-axis). Each bubble represents a country, with color
        for the continent and size for the population.
      </p>
      <p
        style={{
          textAlign: "left",
          marginLeft: MARGIN.left,
          fontSize: "14px",
          color: "#555",
          marginTop: "15px",
          maxWidth: width - MARGIN.left - MARGIN.right,
        }}
      >
        Hover over the bubbles and legend to filter and customise the chart!
      </p>
      <svg width={width} height={height}>
        <g transform={`translate(${MARGIN.left}, ${MARGIN.top})`}>
          {/* Crosshair */}
          {hoveredData && (
            <>
              <line
                x1={0}
                x2={xScale(hoveredData.gdpPercap) - sizeScale(hoveredData.pop)}
                y1={yScale(hoveredData.lifeExp)}
                y2={yScale(hoveredData.lifeExp)}
                stroke="#333"
                strokeWidth={1}
                strokeDasharray="4 4"
              />
              <line
                x1={xScale(hoveredData.gdpPercap)}
                x2={xScale(hoveredData.gdpPercap)}
                y1={yScale(hoveredData.lifeExp) + sizeScale(hoveredData.pop)}
                y2={boundsHeight}
                stroke="#333"
                strokeWidth={1}
                strokeDasharray="4 4"
              />
            </>
          )}

          {/* Circles */}
          {filteredData.map((d, i) => (
            <circle
              key={i}
              cx={xScale(d.gdpPercap)}
              cy={yScale(d.lifeExp)}
              r={sizeScale(d.pop)}
              fillOpacity={0.3}
              fill={colorScale(d.continent)}
              stroke={colorScale(d.continent)}
              strokeWidth={1.5}
              opacity={hoveredData ? (hoveredData === d ? 1 : 0.4) : 1}
              onMouseEnter={() => setHoveredData(d)}
              onMouseLeave={() => setHoveredData(null)}
              style={{ cursor: "pointer" }}
            />
          ))}

          {/* Tooltip */}
          {hoveredData &&
            (() => {
              const tooltipX =
                xScale(hoveredData.gdpPercap) +
                  sizeScale(hoveredData.pop) +
                  12 >
                boundsWidth - 160
                  ? xScale(hoveredData.gdpPercap) -
                    sizeScale(hoveredData.pop) -
                    172
                  : xScale(hoveredData.gdpPercap) +
                    sizeScale(hoveredData.pop) +
                    12;
              const tooltipY =
                yScale(hoveredData.lifeExp) - 80 < 0
                  ? yScale(hoveredData.lifeExp) + sizeScale(hoveredData.pop) + 8
                  : yScale(hoveredData.lifeExp) - 80;
              return (
                <g transform={`translate(${tooltipX}, ${tooltipY})`}>
                  <rect
                    x={0}
                    y={0}
                    width={165}
                    height={95}
                    fill="white"
                    stroke="#333"
                    strokeWidth={0.8}
                  />
                  <text x={8} y={18} fontSize={12} fontWeight="bold">
                    {hoveredData.country}
                  </text>
                  <text x={8} y={34} fontSize={11} fill="#555">
                    {hoveredData.continent}
                  </text>
                  <text x={8} y={50} fontSize={11} fill="#555">
                    Pop: {hoveredData.pop.toLocaleString()}
                  </text>
                  <text x={8} y={64} fontSize={11} fill="#555">
                    GDP: ${Math.round(hoveredData.gdpPercap).toLocaleString()}
                  </text>
                  <text x={8} y={78} fontSize={11} fill="#555">
                    Life Exp: {hoveredData.lifeExp}
                  </text>
                </g>
              );
            })()}

          <g transform={`translate(0, ${boundsHeight})`}>
            <AxisBottom
              xScale={xScale}
              pixelsPerTick={80}
              label="GDP per Capita, ($)"
              height={boundsHeight}
            />
          </g>
          <AxisLeft
            yScale={yScale}
            pixelsPerTick={50}
            label="Life Expectancy"
            width={boundsWidth}
          />
          <g
            transform={`translate(${boundsWidth - 356}, ${boundsHeight - 450})`}
          >
            <Legend
              colorScale={colorScale}
              sizeScale={sizeScale}
              selectedContinents={selectedContinents}
              toggleContinent={toggleContinent}
              setSelectedContinents={setSelectedContinents}
              maxPop={maxPop}
              setMaxPop={setMaxPop}
              minPop={min(data, (d) => d.pop)}
              maxPopValue={max(data, (d) => d.pop)}
              maxGdp={maxGdp}
              setMaxGdp={setMaxGdp}
              maxGdpValue={max(data, (d) => d.gdpPercap)}
              maxLifeExp={maxLifeExp}
              setMaxLifeExp={setMaxLifeExp}
              maxLifeExpValue={max(data, (d) => d.lifeExp)}
              minLifeExp={min(data, (d) => d.lifeExp)}
            />
          </g>
        </g>
      </svg>
      <p
        style={{
          textAlign: "left",
          marginLeft: MARGIN.left,
          fontSize: "14px",
          color: "#999",
          marginTop: "5px",
        }}
      >
        Data from Gapminder, 2007.
      </p>
    </div>
  );
}
