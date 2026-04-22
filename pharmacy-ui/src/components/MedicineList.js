import React, { useEffect, useState, forwardRef, useImperativeHandle } from "react";
import "../App.css";

const MedicineList = forwardRef((props, ref) => {
  const [medicines, setMedicines] = useState([]);

  const fetchData = () => {
    fetch("https://localhost:7278/api/medicine")
      .then(res => res.json())
      .then(data => setMedicines(data));
  };

  useEffect(() => {
    fetchData();
  }, []);

  useImperativeHandle(ref, () => ({
    refresh: fetchData
  }));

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
      <h2>Medicine List</h2>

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
          {medicines.map((m) => (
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

      {/* Legend */}
      <div className="legend">
        <p><span className="dot red"></span> Expiry less than 30 days</p>
        <p><span className="dot yellow"></span> Quantity less than 10</p>
      </div>
    </div>
  );
});

export default MedicineList;