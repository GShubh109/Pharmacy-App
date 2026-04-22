import React, { useState } from "react";
import "../App.css";

function AddMedicine({ onAdd }) {
  const [form, setForm] = useState({
    fullName: "",
    notes: "",
    expiryDate: "",
    quantity: "",
    price: "",
    brand: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("https://localhost:7278/api/medicine", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...form,
        quantity: parseInt(form.quantity),
        price: parseFloat(form.price)
      })
    });

    alert("Medicine Added Successfully");

    onAdd();
  };

  return (
    <div className="card">
      <h2>Add Medicine</h2>

      <form className="form-grid" onSubmit={handleSubmit}>
        
        <div className="form-group">
          <label>Name</label>
          <input
            placeholder="Enter medicine name"
            onChange={e => setForm({ ...form, fullName: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Notes</label>
          <input
            placeholder="Enter notes"
            onChange={e => setForm({ ...form, notes: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Expiry Date</label>
          <input
            type="date"
            onChange={e => setForm({ ...form, expiryDate: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Quantity</label>
          <input
            type="number"
            placeholder="Enter quantity"
            onChange={e => setForm({ ...form, quantity: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Price</label>
          <input
            type="number"
            placeholder="Enter price"
            onChange={e => setForm({ ...form, price: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Brand</label>
          <input
            placeholder="Enter brand"
            onChange={e => setForm({ ...form, brand: e.target.value })}
          />
        </div>

        <div className="form-button">
          <button type="submit">+ Add Medicine</button>
        </div>

      </form>
    </div>
  );
}

export default AddMedicine;