import React from "react";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend } from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend);

export function AnalyticsChart() {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
    datasets: [
      {
        label: "Visits",
        data: [320, 410, 380, 520, 610, 700, 680, 760],
        borderColor: "#b46a2c",
        backgroundColor: "rgba(180,106,44,0.25)",
        fill: true,
        tension: 0.35,
      },
      {
        label: "Orders",
        data: [12, 18, 15, 22, 26, 31, 29, 34],
        borderColor: "#f6e27f",
        backgroundColor: "rgba(246,226,127,0.25)",
        fill: true,
        tension: 0.35,
      },
    ],
  };
  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        labels: { color: "#5b3a29" },
      },
    },
    scales: {
      x: { ticks: { color: "#5b3a29" }, grid: { color: "rgba(180,106,44,0.15)" } },
      y: { ticks: { color: "#5b3a29" }, grid: { color: "rgba(180,106,44,0.15)" } },
    },
  } as const;
  return <Line data={data} options={options} />;
}


