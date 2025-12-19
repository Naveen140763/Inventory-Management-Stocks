import React, { useState } from "react";
import { addProduct } from "../api/productService";

export default function ProductForm() {
  const [product, setProduct] = useState({
    productId: "",
    productName: "",
    categoryCode: "",
    categoryName: "",
    quantity: "",
    price: "",
    stockStatus: ""   // ✅ added
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addProduct(product)
      .then(() => {
        alert("Product Added Successfully");
        setProduct({
          productId: "",
          productName: "",
          categoryCode: "",
          categoryName: "",
          quantity: "",
          price: "",
          stockStatus: ""
        });
      })
      .catch(() => alert("Error adding product"));
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3>Add Product</h3>

      <input name="productId" placeholder="Product ID" value={product.productId} onChange={handleChange} />
      <input name="productName" placeholder="Product Name" value={product.productName} onChange={handleChange} />
      <input name="categoryCode" placeholder="Category Code" value={product.categoryCode} onChange={handleChange} />
      <input name="categoryName" placeholder="Category Name" value={product.categoryName} onChange={handleChange} />
      <input name="quantity" type="number" placeholder="Quantity" value={product.quantity} onChange={handleChange} />
      <input name="price" type="number" placeholder="Price" value={product.price} onChange={handleChange} />

      {/* ✅ Stock Status */}
      <select
        name="stockStatus"
        value={product.stockStatus}
        onChange={handleChange}
      >
        <option value="">Select Stock Status</option>
        <option value="IN_STOCK">In Stock</option>
        <option value="LOW_STOCK">Low Stock</option>
        <option value="OUT_OF_STOCK">Out of Stock</option>
      </select>

      <button type="submit">Add Product</button>
    </form>
  );
}
