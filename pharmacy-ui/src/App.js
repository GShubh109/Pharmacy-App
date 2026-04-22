import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import AllMedicines from "./pages/AllMedicines";

function App() {
  return (
    <Router>
      <nav className="navbar">
        <h2>Pharmacy App</h2>
        <div>
          <Link to="/">Dashboard</Link>
          <Link to="/medicines">All Medicines</Link>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/medicines" element={<AllMedicines />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;