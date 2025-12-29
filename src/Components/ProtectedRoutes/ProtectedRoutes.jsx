import { jwtDecode } from "jwt-decode";
import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoutes({ children }) {
  let token = localStorage.getItem("token");

  try {
    const decoded = jwtDecode(token);
    console.log(decoded);
  } catch (error) {
    console.log("Invalid token");
    localStorage.clear();
    return <Navigate to="/login" />;   // ✅ يرجع للـ Login مش Home
  }

  if (token) {
    return children;
  }

  return <Navigate to="/login" />;
}
