const TRANSACTIONS = [
  { id: 1,  description: "Monthly Salary",   date: "2024-03-29", displayDate: "Mar 29, 2024", category: "Salary",        type: "income",  amount: 5200  },
  { id: 2,  description: "Rent Payment",     date: "2024-03-28", displayDate: "Mar 28, 2024", category: "Housing",       type: "expense", amount: 1400  },
  { id: 3,  description: "Grocery Store",    date: "2024-03-26", displayDate: "Mar 26, 2024", category: "Food",          type: "expense", amount: 182   },
  { id: 4,  description: "Freelance Project",date: "2024-03-25", displayDate: "Mar 25, 2024", category: "Freelance",     type: "income",  amount: 800   },
  { id: 5,  description: "Netflix",          date: "2024-03-24", displayDate: "Mar 24, 2024", category: "Entertainment", type: "expense", amount: 17    },
  { id: 6,  description: "Uber Rides",       date: "2024-03-23", displayDate: "Mar 23, 2024", category: "Transport",     type: "expense", amount: 64    },
  { id: 7,  description: "Stock Dividends",  date: "2024-03-22", displayDate: "Mar 22, 2024", category: "Investment",    type: "income",  amount: 340   },
  { id: 8,  description: "Restaurant Dinner",date: "2024-03-21", displayDate: "Mar 21, 2024", category: "Food",          type: "expense", amount: 95    },
];

const CATEGORY_COLORS = {
  Salary:        { bg: "bg-green-900/40",  text: "text-green-400",  border: "border-green-700/50"  },
  Housing:       { bg: "bg-blue-900/40",   text: "text-blue-400",   border: "border-blue-700/50"   },
  Food:          { bg: "bg-amber-900/40",  text: "text-amber-400",  border: "border-amber-700/50"  },
  Freelance:     { bg: "bg-lime-900/40",   text: "text-lime-400",   border: "border-lime-700/50"   },
  Entertainment: { bg: "bg-pink-900/40",   text: "text-pink-400",   border: "border-pink-700/50"   },
  Transport:     { bg: "bg-purple-900/40", text: "text-purple-400", border: "border-purple-700/50" },
  Investment:    { bg: "bg-cyan-900/40",   text: "text-cyan-400",   border: "border-cyan-700/50"   },
};

export default function Transactions() {
  return (
    <div className="min-h-screen bg-[#020617] text-white p-6 lg:p-10">

      {/* ── Top Bar ── */}
      <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
        <h1 className="text-2xl font-semibold tracking-tight">Transactions</h1>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-[#0d1117] border border-white/[0.06] rounded-lg px-3 py-2">
            <span className="text-gray-500 text-sm">⌕</span>
            <input
              readOnly
              placeholder="Search transactions..."
              className="bg-transparent text-sm text-gray-400 placeholder-gray-600 outline-none w-44"
            />
          </div>
          <button className="bg-[#0d1117] border border-white/[0.06] rounded-lg px-3 py-2 text-gray-400 text-sm">
            ↓
          </button>
        </div>
      </div>

      {/* ── Filters Row ── */}
      <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
        <div className="flex gap-3 flex-wrap">
          {["All Types", "All Categories", "Newest First"].map((label) => (
            <div
              key={label}
              className="flex items-center gap-2 bg-[#0d1117] border border-white/[0.06]
                rounded-lg px-4 py-2 text-sm text-gray-300 cursor-default"
            >
              {label}
              <span className="text-gray-500 text-xs">▾</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500 font-mono">24 transactions</span>
          <button className="bg-amber-400/10 border border-amber-400/30 text-amber-400
            text-sm font-medium px-4 py-2 rounded-lg hover:bg-amber-400/15 transition-colors">
            + Add Transaction
          </button>
        </div>
      </div>

      {/* ── Table ── */}
      <div className="bg-[#0d1117] border border-white/[0.06] rounded-2xl overflow-hidden">
        <table className="w-full">

          {/* Head */}
          <thead>
            <tr className="border-b border-white/[0.06]">
              {[
                { label: "Description", align: "left"  },
                { label: "Date",        align: "left",  sorted: true },
                { label: "Category",    align: "left"  },
                { label: "Type",        align: "left"  },
                { label: "Amount",      align: "right" },
                { label: "Actions",     align: "right" },
              ].map(({ label, align, sorted }) => (
                <th
                  key={label}
                  className={`px-5 py-4 text-[11px] tracking-widest uppercase font-medium
                    text-gray-600 text-${align} cursor-default select-none`}
                >
                  {label}
                  {sorted
                    ? <span className="ml-1 text-amber-400">↓</span>
                    : <span className="ml-1 opacity-40">↕</span>
                  }
                </th>
              ))}
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {TRANSACTIONS.map((tx) => {
              const cat    = CATEGORY_COLORS[tx.category] || { bg: "bg-gray-800", text: "text-gray-400", border: "border-gray-700" }
              const isIncome = tx.type === "income"

              return (
                <tr
                  key={tx.id}
                  className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors"
                >
                  {/* Description */}
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-white">{tx.description}</p>
                    <p className="text-xs text-gray-600 mt-0.5">{tx.displayDate}</p>
                  </td>

                  {/* Date */}
                  <td className="px-5 py-4 text-sm text-gray-500 font-mono">
                    {tx.date}
                  </td>

                  {/* Category Badge */}
                  <td className="px-5 py-4">
                    <span className={`text-xs px-3 py-1 rounded-full border font-medium
                      ${cat.bg} ${cat.text} ${cat.border}`}>
                      {tx.category}
                    </span>
                  </td>

                  {/* Type */}
                  <td className="px-5 py-4">
                    <span className="flex items-center gap-2 text-sm text-gray-300">
                      <span className={`w-1.5 h-1.5 rounded-full ${isIncome ? "bg-green-400" : "bg-red-400"}`} />
                      {isIncome ? "Income" : "Expense"}
                    </span>
                  </td>

                  {/* Amount */}
                  <td className={`px-5 py-4 text-right text-sm font-mono font-semibold
                    ${isIncome ? "text-green-400" : "text-red-400"}`}>
                    {isIncome ? "+" : "-"}${tx.amount.toLocaleString()}
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button className="text-xs px-3 py-1.5 rounded-md border border-white/[0.06]
                        text-gray-400 hover:text-white hover:bg-white/[0.05] transition-all">
                        Edit
                      </button>
                      <button className="text-xs px-3 py-1.5 rounded-md border border-white/[0.06]
                        text-gray-400 hover:text-red-400 hover:border-red-500/30
                        hover:bg-red-500/[0.08] transition-all">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

    </div>
  )
}