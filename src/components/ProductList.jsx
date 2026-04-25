import React, { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";
import ClipLoader from "react-spinners/ClipLoader";

export default function ProductList() {
  const [products, setProducts] = useState([]); // Small fix: SetProducts → setProducts
  const [categories, setCategories] = useState([]); // Small fix: SetCategory → setCategories
  const [activeCat, setActiveCat] = useState("All");
  const [loading, setLoading] = useState(true);
  const getProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get("https://fakestoreapi.com/products");
      setProducts(response.data);
      setActiveCat("All");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  const getCategories = async () => {
    try {
      const response = await axios.get(
        "https://fakestoreapi.com/products/categories"
      );
      setCategories(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const getProductsByCategory = async (category) => {
    try {
      setLoading(true);
      const response = await axios.get(
        `https://fakestoreapi.com/products/category/${category}`
      );
      setProducts(response.data);
      setActiveCat(category);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
    getCategories();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <ClipLoader color="#802c6e" size={60} />
      </div>
    );
  }

  return (
    <>
      <div className="mb-4 d-flex flex-wrap gap-2">
        <button
          className={`btn ${activeCat === "All" ? "btn-primary" : "btn-outline-primary"}`}
          onClick={getProducts}
        >
          All
        </button>

        {categories.map((cat) => (
          <button
            key={cat}
            className={`btn ${activeCat === cat ? "btn-secondary text-white" : "btn-outline-secondary"}`}
            onClick={() => getProductsByCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="row">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}