import React, { useState } from "react";
import { getProductById } from "../api/productService";

export default function ProductTable() {
  const [productId, setProductId] = useState("");
  const [products, setProducts] = useState([]);

  const searchProduct = () => {
    getProductById(productId)
      .then((res) => {
        const data = Array.isArray(res.data) ? res.data : [res.data];
        setProducts(data);
      })
      .catch(() => alert("Product not found"));
  };

  return (
    <div className="card">
      <h3>Search Product</h3>

      <div style={{ display: "flex", gap: "10px" }}>
        <input
          placeholder="Enter Product ID"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
        />
        <button onClick={searchProduct}>Search</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Product ID</th>
            <th>Product Name</th>
            <th>Category Code</th>   {/* ✅ */}
            <th>Category Name</th>   {/* ✅ */}
            <th>Quantity</th>
            <th>Price</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="7">No product found</td>
            </tr>
          ) : (
            products.map((p, index) => (
              <tr key={index}>
                <td>{p.productId}</td>
                <td>{p.productName}</td>
                <td>{p.categoryCode}</td>   {/* ✅ */}
                <td>{p.categoryName}</td>   {/* ✅ */}
                <td>{p.quantity}</td>
                <td>{p.price}</td>
                <td>
                  <span className={`status ${p.stockStatus?.toLowerCase()}`}>
                    {p.stockStatus}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
