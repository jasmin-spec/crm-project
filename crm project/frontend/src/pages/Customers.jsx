import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCustomers = async () => {
    try {
      const res = await api.get("/customers");
      setCustomers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this customer?")) return;
    try {
      await api.delete(`/customers/${id}`);
      setCustomers(customers.filter(c => c._id !== id));
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Customers</h2>
        <Link to="/customers/add" className="bg-blue-600 text-white px-3 py-1 rounded">Add Customer</Link>
      </div>

      {customers.length === 0 ? (
        <div className="bg-white p-4 rounded shadow">No customers yet.</div>
      ) : (
        <div className="grid gap-4">
          {customers.map(c => (
            <div key={c._id} className="bg-white p-4 rounded shadow flex justify-between items-start">
              <div>
                <h3 className="font-semibold">{c.name}</h3>
                <p className="text-sm text-gray-600">{c.email}</p>
                <p className="text-sm text-gray-600">{c.phone}</p>
                <p className="text-sm text-gray-500">{c.address}</p>
              </div>
              <div className="flex flex-col gap-2">
                <Link to={`/customers/edit/${c._id}`} className="text-sm bg-yellow-400 text-black px-3 py-1 rounded">Edit</Link>
                <button onClick={() => handleDelete(c._id)} className="text-sm bg-red-500 text-white px-3 py-1 rounded">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
