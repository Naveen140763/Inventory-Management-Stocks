import React from "react";
import ProductForm from "../components/ProductForm";
import ProductTable from "../components/ProductTable";

export default function ProductPage() {
  return (
    <div className="container">
      <ProductForm />
      <ProductTable />
    </div>
  );
}
