import React from "react";
import { Navigate, Outlet } from "react-router-dom";

/**
 * Protects nested routes. If token missing -> redirect to /login
 */
export default function ProtectedRoute() {
  const token = localStorage.getItem("token");
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}
