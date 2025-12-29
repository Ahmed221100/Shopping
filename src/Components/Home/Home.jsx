import React from "react";
import { motion } from "framer-motion";
import tshirtImage from "../../assets/tshirt.png"; // لازم تكون صورة بخلفية شفافة (PNG)
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        minHeight: "100vh",
        padding: "2rem",
        background: "linear-gradient(270deg, #ff9a9e, #fad0c4, #fad0c4, #ff9a9e)",
        backgroundSize: "800% 800%",

       


        animation: "gradientAnimation 5s ease infinite",
        overflow: "hidden",

      }}
    >
      {/* القسم الأيسر */}
      <motion.div
        style={{ flex: 1, paddingRight: "2rem" }}
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.h1
          style={{
            fontSize: "2.8rem",
            marginBottom: "1rem",
            fontWeight: "bold",
            color: "#222",
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          }}
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          High-quality youth T-shirts
        </motion.h1>

        <motion.p
          style={{
            fontSize: "1.2rem",
            marginBottom: "2rem",
            lineHeight: "1.6",
            // color: "#333",
            color: "linear-gradient(270deg, #212121, #424242, #616161, #bdbdbd)",
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" ,
            


          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          Discover our wide range of T-shirts designed to suit your everyday style with unparalleled comfort.
        </motion.p>

        <motion.button
          whileHover={{
            scale: 1.1,
            backgroundColor: "#444",
            boxShadow: "0 0 20px rgba(0,0,0,0.4)",
          }}
          whileTap={{ scale: 0.95 }}
          style={{
            padding: "1rem 2rem",
            background: "#111",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "1rem",
            fontWeight: "bold",
            boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
            transition: "all 0.3s ease",
          }}
        >
          Buy it now
        </motion.button>

        <motion.button
          whileHover={{
            scale: 1.1,
            color: "#444",
            boxShadow: "0 0 20px rgba(0,0,0,0.2)",
          }}
          whileTap={{ scale: 0.95 }}
          style={{
            padding: "1rem 2rem",
            background: "transparent",
            color: "#111",
            border: "2px solid #111",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "1rem",
            fontWeight: "bold",
            marginLeft: "1rem",
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
            transition: "all 0.3s ease",
          }}
        >
          <Link to="/products" style={{ textDecoration: "none", color: "#111" }}>
            Learn More
          </Link>
        </motion.button>
      </motion.div>

      {/* القسم الأيمن */}
      <motion.div
        style={{ flex: 1, display: "flex", justifyContent: "center" }}
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.img
          src={tshirtImage}
          alt="T-shirt"
          width="450"
          initial={{ y: -20, rotate: -2 }}
          animate={{ y: [-20, 20, -20], rotate: [-2, 2, -2] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{ scale: 1.08 }}
          style={{
            filter: "drop-shadow(0 10px 15px rgba(0,0,0,0.3))",
          }}
        />
      </motion.div>

      {/* CSS Animation */}
      <style>
        {`
          @keyframes gradientAnimation {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
                        0% { background-position: 0% 50%; }

          }
        `}
      </style>
    </div>
  );
}
