import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

// Expanded data for Platelets and other stats
const data = [
  {
    day: "Day 1",
    hr: 72,
    bp: 118,
    spo2: 98,
    platelets: 250,
    wbc: 7.2,
    glucose: 110,
    temp: 98.6,
    resp: 16,
    pulse: 72,
  },
  {
    day: "Day 2",
    hr: 78,
    bp: 125,
    spo2: 97,
    platelets: 210,
    wbc: 8.5,
    glucose: 145,
    temp: 99.1,
    resp: 18,
    pulse: 78,
  },
  {
    day: "Day 3",
    hr: 92,
    bp: 138,
    spo2: 95,
    platelets: 190,
    wbc: 11.2,
    glucose: 160,
    temp: 100.2,
    resp: 20,
    pulse: 92,
  },
  {
    day: "Day 4",
    hr: 84,
    bp: 128,
    spo2: 98,
    platelets: 220,
    wbc: 9.8,
    glucose: 130,
    temp: 99.5,
    resp: 17,
    pulse: 84,
  },
  {
    day: "Today",
    hr: 74,
    bp: 120,
    spo2: 99,
    platelets: 240,
    wbc: 7.5,
    glucose: 115,
    temp: 98.4,
    resp: 16,
    pulse: 74,
  },
];

const VitalSignChart = () => {
  // 1. State to track which group of 3 graphs to show
  const [activeCategory, setActiveCategory] = useState("Vitals");

  const theme = {
    bgMain: "bg-Myblue5",
    bgCard: "bg-Myblue2",
    textMain: "text-slate-900",
    textOnCard: "text-black",
    chartStroke: "#0f172a",
    gridStroke: "rgba(255, 255, 255, 0.50)",
    axisColor: "#ccfbf1",
  };

  // 2. Organized Stat Groups (Total 9 stats)
  const categories = {
    Vitals: [
      { label: "Heart Rate (BPM)", key: "hr", domain: [60, 100] },
      { label: "Blood Pressure (mmHg)", key: "bp", domain: [100, 150] },
      { label: "Oxygen (%)", key: "spo2", domain: [94, 100], isArea: true },
    ],
    "Blood Labs": [
      { label: "Platelets (k/µL)", key: "platelets", domain: [150, 450] },
      { label: "WBC Count", key: "wbc", domain: [4, 12] },
      {
        label: "Glucose (mg/dL)",
        key: "glucose",
        domain: [70, 200],
        isArea: true,
      },
    ],
    Systemic: [
      { label: "Body Temp (°F)", key: "temp", domain: [97, 103] },
      { label: "Respiratory Rate", key: "resp", domain: [12, 25] },
      { label: "Pulse Pressure", key: "pulse", domain: [30, 60], isArea: true },
    ],
  };

  const sharedActiveDot = {
    r: 6,
    fill: theme.chartStroke,
    stroke: "#fff",
    strokeWidth: 2,
  };

  return (
    <div
      className={`max-w-337.5 h-[70vh] mx-auto flex flex-col ${theme.bgMain} p-2  border border-gray-100 Mybox overflow-hidden  `}
    >



      {/* Header with Navigation Buttons */}
      <div className="flex justify-between items-center mb-3 border-b border-gray-100 pb-2 shrink-0 ">





        <div className="flex gap-8">
          {Object.keys(categories).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-Myfont2 text-sm font-semibold tracking-widest uppercase transition-colors ${
                activeCategory === cat
                  ? "text-black border-b-2 border-Myblue1"
                  : theme.textMain + " opacity-40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>


        

        {/* <div className="bg-teal-50 px-2 py-0.5 rounded-full">
          <span className="text-teal-600 font-bold text-[10px]">LIVE FEED</span>
        </div> */}
      </div>










      <div className="flex-grow flex flex-col gap-1 min-h-0  rounded-[4px]">


        {categories[activeCategory].map((stat) => (


          <div
            key={stat.key}
            className={`${theme.bgCard} flex-1 min-h-0 px-2 py-1 rounded-[4px] flex flex-col`}
          >
            <p
              className={`${theme.textOnCard} text-[11px] font-Myfont2 uppercase tracking-widest mb-1`}
            >
              {stat.label}
            </p>






            <div className="flex-grow ">




              <ResponsiveContainer width="100%" height="100%">
                {stat.isArea ? 
                
                
                
                (
                  /* Render AreaChart for the 3rd slot in each category */
                  <AreaChart
                    data={data}
                    syncId="tripleMonitor"
                    margin={{ top: 5, right: 5, left: -30, bottom: -5 }}
                  >
                    
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke={theme.gridStroke}
                      vertical={true}
                    />
                    <XAxis
                      dataKey="day"
                      stroke="#ffffff"
                      fontSize={10}
                      tickMargin={5}
                      axisLine={false}
                      tickLine={false}
                      fontWeight="bold"
                      
                    />
                    <YAxis
                      domain={stat.domain}
                      stroke={theme.axisColor}
                      fontSize={10}
                      fontWeight="bold"
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip cursor={{ stroke: theme.chartStroke }} />
                    <Area
                      type="monotone"
                      dataKey={stat.key}
                      stroke={theme.chartStroke}
                      strokeWidth={2}
                      isAnimationActive={false}
                      dot={{ r: 3, fill: theme.chartStroke }}
                      activeDot={sharedActiveDot}
                      fill="url(#optiArea)"
                    />
                  </AreaChart>
                ) :
                
                
                
                
                
                (
                  /* Render LineChart for the first 2 slots */
                  <LineChart
                    data={data}
                    syncId="tripleMonitor"
                    margin={{ top: 5, right: 5, left: -30, bottom: -15 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke={theme.gridStroke}
                      vertical={true}
                    />
                    <XAxis dataKey="day" hide />
                    <YAxis
                      domain={stat.domain}
                      stroke={theme.axisColor}
                      fontSize={10}
                      fontWeight="bold"
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip cursor={{ stroke: theme.chartStroke }} />
                    <Line
                      type="monotone"
                      dataKey={stat.key}
                      stroke={theme.chartStroke}
                      strokeWidth={2}
                      isAnimationActive={false}
                      dot={{ r: 3, fill: theme.chartStroke }}
                      activeDot={sharedActiveDot}
                    />
                  </LineChart>
                )}
              </ResponsiveContainer>





            </div>
          </div>
        ))}
      </div>




    </div>
  );
};

export default VitalSignChart;
