import React, { useEffect, useState } from "react";
import AddMedicine from "../components/AddMedicine";

function Dashboard() {
  const [recent, setRecent] = useState([]);

  const fetchRecent = () => {
    fetch("https://localhost:7278/api/medicine")
      .then(res => res.json())
      .then(data => {
        // show last 5 medicines
        const sorted = data.reverse().slice(0, 5);
        setRecent(sorted);
      });
  };

  useEffect(() => {
    fetchRecent();
  }, []);

  return (
    <div>
      <AddMedicine onAdd={fetchRecent} />

      <h3>Recently Added</h3>

      <ul>
        {recent.map(m => (
          <li key={m.id}>
            {m.fullName} - {m.brand}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;