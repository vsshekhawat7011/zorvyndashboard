import { useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Filler,
  Tooltip,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Filler, Tooltip);

// ── Data ──
const RANGE_DATA = {
  "1M": {
    labels: ["Mar 1", "Mar 5", "Mar 10", "Mar 15", "Mar 20", "Mar 25", "Mar 30"],
    values: [1200, 1900, 1700, 2200, 2500, 2300, 2800],
  },
  "3M": {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    values: [1500, 1800, 2100, 2600, 3000, 3200, 3500],
  },
  "6M": {
    labels: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr"],
    values: [1000, 1400, 1800, 2200, 2600, 3000, 3400],
  },
};

const SUMMARY_CARDS = [
  { label: "Total Balance",  value: "₹13,149", delta: "+12.4%", up: true,  accent: "#5c8de0" },
  { label: "Total Income",   value: "₹18,790", delta: "+8.2%",  up: true,  accent: "#4caf82" },
  { label: "Total Expenses", value: "₹5,641",  delta: "-3.1%",  up: false, accent: "#e05c5c" },
  { label: "Transactions",   value: "24",       delta: "This month",        accent: "#9b7de8" },
];

const SPENDING_DATA = [
  { name: "Housing",       value: 4200, color: "#5c8de0" },
  { name: "Food",          value: 519,  color: "#e8a24c" },
  { name: "Shopping",      value: 378,  color: "#e0c85c" },
  { name: "Healthcare",    value: 195,  color: "#4caf82" },
  { name: "Transport",     value: 184,  color: "#9b7de8" },
  { name: "Utilities",     value: 148,  color: "#5ccee0" },
  { name: "Entertainment", value: 17,   color: "#6b7280" },
];

// ── Sub-components ──

function SummaryCard({ label, value, delta, up, accent }) {
  const deltaColor = up === true ? "text-green-400" : up === false ? "text-red-400" : "text-gray-500";
  const deltaIcon  = up === true ? "↑" : up === false ? "↓" : "";

  return (
    <div className="bg-[#0d1117] border border-white/[0.06] rounded-2xl p-5 hover:-translate-y-0.5 transition-transform duration-200">
      <div className="w-7 h-0.5 rounded-full mb-4" style={{ background: accent }} />
      <p className="text-[11px] tracking-widest uppercase text-gray-500 mb-2">{label}</p>
      <p className="text-2xl font-semibold text-white mb-2">{value}</p>
      <p className={`text-xs ${deltaColor}`}>
        {deltaIcon} {delta}
      </p>
    </div>
  );
}

function RangeToggle({ active, onChange }) {
  return (
    <div className="flex bg-[#0d1117] border border-white/[0.06] rounded-lg p-1 gap-1">
      {["1M", "3M", "6M"].map((r) => (
        <button
          key={r}
          onClick={() => onChange(r)}
          className={`px-3 py-1.5 text-xs rounded-md font-medium transition-all duration-150 ${
            active === r
              ? "bg-[#1a2235] text-white border border-white/10"
              : "text-gray-500 hover:text-gray-300"
          }`}
        >
          {r}
        </button>
      ))}
    </div>
  );
}

function BalanceTrendCard({ range, onRangeChange }) {
  const chartData = {
    labels: RANGE_DATA[range].labels,
    datasets: [
      {
        data: RANGE_DATA[range].values,
        borderColor: "#5c8de0",
        backgroundColor: "rgba(92,141,224,0.08)",
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 5,
        pointHoverBackgroundColor: "#5c8de0",
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#1a2235",
        borderColor: "rgba(255,255,255,0.08)",
        borderWidth: 1,
        titleColor: "#e2e8f0",
        bodyColor: "#9ca3af",
        padding: 10,
        cornerRadius: 8,
        callbacks: { label: (ctx) => " ₹" + ctx.parsed.y.toLocaleString() },
      },
    },
    scales: {
      x: {
        grid: { color: "rgba(255,255,255,0.04)", drawBorder: false },
        ticks: { color: "#4b5563", font: { size: 11 } },
      },
      y: {
        grid: { color: "rgba(255,255,255,0.04)", drawBorder: false },
        ticks: {
          color: "#4b5563",
          font: { size: 11 },
          callback: (v) => "₹" + v.toLocaleString(),
        },
      },
    },
  };

  return (
    <div className="bg-[#0d1117] border border-white/[0.06] rounded-2xl p-6">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-base font-medium text-white">Balance Trend</h2>
          <p className="text-sm text-gray-500 mt-0.5">Running balance over time</p>
        </div>
        <RangeToggle active={range} onChange={onRangeChange} />
      </div>
      <div className="h-52">
        <Line data={chartData} options={chartOptions} />
      </div>
    </div>
  );
}

function CategorySpendingCard() {
  const max = SPENDING_DATA[0].value;

  return (
    <div className="bg-[#0d1117] border border-white/[0.06] rounded-2xl p-6">
      <h2 className="text-base font-medium text-white mb-1">Category Spending</h2>
      <p className="text-sm text-gray-500 mb-6">Expense distribution</p>

      <div className="flex flex-col gap-4">
        {SPENDING_DATA.map((item) => (
          <div key={item.name} className="flex items-center gap-4">
            <span className="text-sm text-gray-400 text-right w-24 shrink-0">
              {item.name}
            </span>
            <div className="flex-1 h-2 bg-white/[0.06] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${(item.value / max) * 100}%`,
                  background: item.color,
                }}
              />
            </div>
            <span className="text-sm text-gray-400 w-14 text-right shrink-0 font-mono">
              ${item.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main Dashboard ──

export default function Dashboard() {
  const [range, setRange] = useState("1M");

  return (
    <div className="min-h-screen bg-[#020617] text-white p-6 lg:p-10">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-xl font-semibold text-white">Dashboard Overview</h1>
        <p className="text-sm text-gray-500 mt-1">Welcome back — here's your financial summary</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {SUMMARY_CARDS.map((card) => (
          <SummaryCard key={card.label} {...card} />
        ))}
      </div>

      {/* Charts — side by side on large screens */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BalanceTrendCard range={range} onRangeChange={setRange} />
        <CategorySpendingCard />
      </div>

    </div>
  );
}