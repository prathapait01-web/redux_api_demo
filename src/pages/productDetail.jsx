import React from "react";
import { useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();
  const { items } = useSelector((state) => state.products);

  const product = items.find((p) => p.id === parseInt(id));

  if (!product) return <p style={{ padding: "20px" }}>Product not found</p>;

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "500px",
        margin: "20px auto",
        border: "1px solid #ddd",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ marginBottom: "10px", color: "#333" }}>{product.title}</h2>
      <p style={{ fontSize: "18px", marginBottom: "20px" }}>
        Price: <b>${product.price}</b>
      </p>
      <Link to="/products">
        <button
          style={{
            padding: "8px 15px",
            background: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Back to List
        </button>
      </Link>
    </div>
  );
}
