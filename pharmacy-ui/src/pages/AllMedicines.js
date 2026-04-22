import React, { useEffect, useState } from "react";

function AllMedicines() {
  const [medicines, setMedicines] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  useEffect(() => {
    fetch("https://localhost:7278/api/medicine")
      .then(res => res.json())
      .then(data => setMedicines(data));
  }, []);

  // 🔍 Search filter
  const filtered = medicines.filter(m =>
    m.fullName.toLowerCase().includes(search.toLowerCase())
  );

  // 📄 Pagination
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = filtered.slice(indexOfFirst, indexOfLast);

  // 🎨 Get row color based on expiry and quantity
  const getRowClass = (medicine) => {
    const expiry = new Date(medicine.expiryDate);
    const today = new Date();
    const diffDays = (expiry - today) / (1000 * 60 * 60 * 24);

    if (diffDays < 30) return "row-red";
    if (medicine.quantity < 10) return "row-yellow";
    return "";
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="card">
      <h2>All Medicines</h2>

      {/* Search */}
      <input
        placeholder="Search medicine..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "10px", padding: "8px", width: "300px" }}
      />

      {/* Table */}
      <table className="modern-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Expiry</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Brand</th>
          </tr>
        </thead>

        <tbody>
          {currentItems.map(m => (
            <tr key={m.id} className={getRowClass(m)}>
              <td>{m.fullName}</td>
              <td>{formatDate(m.expiryDate)}</td>
              <td>{m.quantity}</td>
              <td>₹ {m.price}</td>
              <td>{m.brand}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div style={{ marginTop: "10px" }}>
        {Array.from({ length: Math.ceil(filtered.length / itemsPerPage) }).map((_, i) => (
          <button key={i} onClick={() => setCurrentPage(i + 1)}>
            {i + 1}
          </button>
        ))}
      </div>

      {/* Legend */}
      <div className="legend">
        <p><span className="dot red"></span> Expiry less than 30 days</p>
        <p><span className="dot yellow"></span> Quantity less than 10</p>
      </div>
    </div>
  );
}

export default AllMedicines;