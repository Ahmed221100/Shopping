import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Empty() {
  return (
    <div 
      className="d-flex flex-column justify-content-center align-items-center" 
      style={{ minHeight: "60vh", textAlign: "center" }}
    >
      {/* أيقونة عربة */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.6, type: "spring" }}
      >
        <i 
          className="fa-solid fa-cart-shopping text-secondary" 
          style={{ fontSize: "4rem", marginBottom: "1rem" }}
        ></i>
      </motion.div>

      {/* النص */}
      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ marginBottom: "1rem", color: "#333" }}
      >
        Your Cart is Empty
      </motion.h3>
      <p style={{ color: "#666", marginBottom: "2rem" }}>
        Looks like you haven’t added any products yet.
      </p>

      {/* زر العودة للتسوق */}
      <motion.div whileHover={{ scale: 1.1 }}>
        <Link 
          to="/products" 
          className="btn btn-primary px-4 py-2 fw-bold"
          style={{ borderRadius: "8px" }}
        >
          Start Shopping
        </Link>
      </motion.div>
    </div>
  );
}
