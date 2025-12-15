import React, { useEffect, useState } from "react";
import api from "../api";
import { useNavigate, useParams } from "react-router-dom";

export default function AddEditCustomer() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });
  const [err, setErr] = useState("");
  const navigate = useNavigate();
  const params = useParams();
  const isEdit = Boolean(params.id);

  useEffect(() => {
    if (isEdit) {
      // load customer data
      api.get(`/customers/${params.id}`)
        .then(res => setForm(res.data))
        .catch(err => console.error(err));
    }
  }, [isEdit, params.id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    if (!form.name) return setErr("Name is required");
    try {
      if (isEdit) {
        await api.put(`/customers/${params.id}`, form);
      } else {
        await api.post("/customers", form);
      }
      navigate("/customers");
    } catch (error) {
      setErr(error.response?.data?.msg || "Save failed");
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">{isEdit ? "Edit" : "Add"} Customer</h2>
      {err && <div className="bg-red-100 text-red-700 p-2 mb-3 rounded">{err}</div>}
      <form onSubmit={submit} className="space-y-3">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="w-full p-2 border rounded" />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full p-2 border rounded" />
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="w-full p-2 border rounded" />
        <textarea name="address" value={form.address} onChange={handleChange} placeholder="Address" className="w-full p-2 border rounded" />
        <div className="flex gap-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">{isEdit ? "Update" : "Add"}</button>
          <button type="button" onClick={() => navigate("/customers")} className="bg-gray-200 px-4 py-2 rounded">Cancel</button>
        </div>
      </form>
    </div>
  );
}
