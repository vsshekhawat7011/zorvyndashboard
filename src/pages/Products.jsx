import { useState } from "react";

const monthlyData = [
  { month: "Oct", income: 3800, expense: 2100 },
  { month: "Nov", income: 4200, expense: 2400 },
  { month: "Dec", income: 5100, expense: 3200 },
  { month: "Jan", income: 4600, expense: 2800 },
  { month: "Feb", income: 5300, expense: 3100 },
  { month: "Mar", income: 18200, expense: 3600 },
];

const categories = [
  { name: "Housing", amount: 4200, color: "#60a5fa", pct: 100 },
  { name: "Food", amount: 519, color: "#f97316", pct: 12 },
  { name: "Shopping", amount: 378, color: "#eab308", pct: 9 },
  { name: "Healthcare", amount: 195, color: "#34d399", pct: 5 },
  { name: "Transport", amount: 184, color: "#a78bfa", pct: 4 },
  { name: "Utilities", amount: 148, color: "#22d3ee", pct: 4 },
];

const statCards = [
  { icon: "🔥", label: "TOP SPENDING CATEGORY", value: "Housing", sub: "$4,200 total – your biggest expense category.", green: false },
  { icon: "💰", label: "SAVINGS RATE", value: "69%", sub: "Excellent! You're saving a healthy portion of income.", green: false },
  { icon: "📊", label: "AVG EXPENSE SIZE", value: "$353", sub: "Average across 16 expense transactions recorded.", green: false },
  { icon: "📈", label: "NET POSITION", value: "+$12,429", sub: "You're in surplus – income exceeds expenses.", green: true },
];

const maxIncome = Math.max(...monthlyData.map((d) => d.income));
const chartHeight = 160;

export default function Products() {
  const [search, setSearch] = useState("");

  return (
    <div style={{ background: "#0d0f14", minHeight: "100vh", color: "#e2e8f0", fontFamily: "sans-serif" }}>
      
      {/* Header */}
      <div style={{ background: "#111318", borderBottom: "1px solid #1e2330", padding: "14px 28px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, margin: 0, color: "#f1f5f9" }}>Insights & Analytics</h1>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ background: "#1a1d27", border: "1px solid #2a2f3e", borderRadius: 10, padding: "8px 14px", display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ color: "#64748b" }}>🔍</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search transactions..."
              style={{ background: "transparent", border: "none", outline: "none", color: "#94a3b8", fontSize: 13, width: 200 }}
            />
          </div>
        </div>
      </div>

      <div style={{ padding: "24px 28px", maxWidth: 1300, margin: "0 auto" }}>

        {/* Stat Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 20 }}>
          {statCards.map((card, i) => (
            <div key={i} style={{ background: "#151821", border: "1px solid #1e2330", borderRadius: 16, padding: "20px 20px 16px" }}>
              <div style={{ fontSize: 22, marginBottom: 10 }}>{card.icon}</div>
              <p style={{ fontSize: 10, letterSpacing: "0.1em", color: "#64748b", fontWeight: 600, marginBottom: 6, textTransform: "uppercase", margin: "0 0 6px" }}>{card.label}</p>
              <p style={{ fontSize: 26, fontWeight: 800, color: card.green ? "#34d399" : "#f1f5f9", margin: "0 0 8px", letterSpacing: "-0.02em" }}>{card.value}</p>
              <p style={{ fontSize: 12, color: "#64748b", lineHeight: 1.5, margin: 0 }}>{card.sub}</p>
            </div>
          ))}
        </div>

        {/* Bottom Row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>

          {/* Monthly Chart */}
          <div style={{ background: "#151821", border: "1px solid #1e2330", borderRadius: 16, padding: 24 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: "#f1f5f9", margin: "0 0 4px" }}>Monthly Comparison</h2>
            <p style={{ fontSize: 12, color: "#64748b", margin: "0 0 16px" }}>Income vs Expenses by month</p>

            {/* Legend */}
            <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
              {[{ color: "#34d399", label: "Income" }, { color: "#f87171", label: "Expense" }].map((l) => (
                <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 3, background: l.color }} />
                  <span style={{ fontSize: 12, color: "#94a3b8" }}>{l.label}</span>
                </div>
              ))}
            </div>

            {/* Bar Chart */}
            <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: chartHeight + 24, paddingBottom: 24, position: "relative" }}>
              {/* Y-axis labels */}
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: chartHeight, marginRight: 4 }}>
                {["$20k", "$16k", "$12k", "$8k", "$4k", "$0"].map((v) => (
                  <span key={v} style={{ fontSize: 10, color: "#475569" }}>{v}</span>
                ))}
              </div>

              {monthlyData.map((d) => {
                const incH = Math.round((d.income / 20000) * chartHeight);
                const expH = Math.round((d.expense / 20000) * chartHeight);
                return (
                  <div key={d.month} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                    <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: chartHeight }}>
                      <div style={{ width: 14, height: incH, background: "#34d399", borderRadius: "4px 4px 0 0" }} />
                      <div style={{ width: 14, height: expH, background: "#f87171", borderRadius: "4px 4px 0 0" }} />
                    </div>
                    <span style={{ fontSize: 11, color: "#64748b", marginTop: 4 }}>{d.month}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top Categories */}
          <div style={{ background: "#151821", border: "1px solid #1e2330", borderRadius: 16, padding: 24 }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: "#f1f5f9", margin: "0 0 4px" }}>Top Expense Categories</h2>
            <p style={{ fontSize: 12, color: "#64748b", margin: "0 0 20px" }}>Ranked by total spend</p>

            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {categories.map((cat) => (
                <div key={cat.name}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: cat.color }} />
                      <span style={{ fontSize: 13, color: "#cbd5e1", fontWeight: 500 }}>{cat.name}</span>
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 700, color: "#f1f5f9" }}>${cat.amount.toLocaleString()}</span>
                  </div>
                  <div style={{ height: 5, background: "#1e2330", borderRadius: 99, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${cat.pct}%`, background: cat.color, borderRadius: 99 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}