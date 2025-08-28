import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, deleteProduct } from "../features/products/ProductsSlice";
import { Link } from "react-router-dom";

export default function ProductList() {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "0 auto" }}>
      <h2 style={{ marginBottom: "20px", textAlign: "center" }}>Product List</h2>
      <Link to="/create">
        <button
          style={{
            marginBottom: "15px",
            padding: "10px 15px",
            background: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          + Add Product
        </button>
      </Link>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {items.map((p) => (
          <li
            key={p.id}
            style={{
              marginBottom: "15px",
              padding: "15px",
              border: "1px solid #ddd",
              borderRadius: "8px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <div>
              <Link
                to={`/products/${p.id}`}
                style={{ fontWeight: "bold", color: "#333", textDecoration: "none" }}
              >
                {p.title}
              </Link>
              <p style={{ margin: 0, color: "#555" }}>${p.price}</p>
            </div>
            <div>
              <button
                onClick={() => dispatch(deleteProduct(p.id))}
                style={{
                  marginRight: "10px",
                  padding: "6px 12px",
                  background: "#dc3545",
                  color: "#fff",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
              <Link to={`/edit/${p.id}`}>
                <button
                  style={{
                    padding: "6px 12px",
                    background: "#ffc107",
                    color: "#333",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  Edit
                </button>
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
