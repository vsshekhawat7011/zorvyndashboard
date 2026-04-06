import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Users from "./pages/Users";
import Products from "./pages/Products";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100">

      {/* SIDEBAR */}
      <aside
        className={`fixed top-0 left-0 z-40 w-64 h-screen bg-gray-900 text-white transition-transform 
        ${open ? "translate-x-0" : "-translate-x-full"} sm:translate-x-0`}
      >
        <div className="p-4 text-xl font-bold border-b border-gray-700">
          <div className="w-34 "><img src="./public/zorvynfulllogolight.png" /></div>

        </div>

        <ul className="p-4 space-y-2">
          <Link to="/" className="block p-2 hover:bg-gray-800 rounded">
           DASHBOARD
          </Link>
          <Link to="/users" className="block p-2 hover:bg-gray-800 rounded">
            TRANSACTIONS
          </Link>
          <Link to="/products" className="block p-2 hover:bg-gray-800 rounded">
            INSIGHTS
          </Link>

        </ul>
      </aside>

      {/* MAIN AREA */}
      <div className="flex-1 sm:ml-64 ">

        {/* HEADER */}
        <nav className="bg-gray-900 shadow-md p-4 flex justify-between items-center ">

          {/* Toggle Button (mobile) */}
          <button
            onClick={() => setOpen(!open)}
            className="sm:hidden text-gray-700"
          >
            ☰
          </button>

          <h1 className="text-lg font-semibold text-white">My Dashboard</h1>

          <input
            type="text"
            placeholder="Search..."
            className="border px-3 py-1 rounded text-white"
          />
        </nav>
        <div className="p-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/users" element={<Users />} />
            <Route path="/products" element={<Products />} />
          </Routes>
        </div>

      </div>
    </div>
  );
}