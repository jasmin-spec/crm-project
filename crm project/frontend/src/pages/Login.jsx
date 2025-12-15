import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const res = await api.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user_name", res.data.user?.name || "");
      localStorage.setItem("user_email", res.data.user?.email || "");
      navigate("/dashboard");
    } catch (error) {
      setErr(error.response?.data?.msg || error.message || "Login failed");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      {err && <div className="bg-red-100 text-red-700 p-2 mb-3 rounded">{err}</div>}
      <form onSubmit={submit} className="space-y-3">
        <input name="email" value={form.email} onChange={handleChange}
               placeholder="Email" className="w-full p-2 border rounded" />
        <input name="password" value={form.password} onChange={handleChange}
               type="password" placeholder="Password" className="w-full p-2 border rounded" />
        <button className="w-full bg-blue-600 text-white py-2 rounded">Login</button>
      </form>
      <p className="mt-3 text-sm">Don't have an account? <Link to="/register" className="text-blue-600">Register</Link></p>
    </div>
  );
}
