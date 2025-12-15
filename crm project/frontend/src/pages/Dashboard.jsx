import React, { useEffect, useState } from "react";
import api from "../api";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const res = await api.get("/customers");
        setCount(res.data.length || 0);
      } catch (err) {
        // ignore errors here, protected route handles redirect on token missing
      }
    };
    fetchCount();
  }, []);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded shadow">
          <h3 className="text-sm text-gray-500">Total Customers</h3>
          <p className="text-3xl font-bold">{count}</p>
          <Link to="/customers" className="text-sm text-blue-600 mt-2 inline-block">View customers</Link>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h3 className="text-sm text-gray-500">Quick Actions</h3>
          <Link to="/customers/add" className="block mt-2 bg-blue-600 text-white py-2 px-3 rounded w-max">Add customer</Link>
        </div>
      </div>
    </div>
  );
}
