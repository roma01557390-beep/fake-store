import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet";
import ClipLoader from "react-spinners/ClipLoader";

export default function ProductDetail() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProduct = async () => {
      try {
        const response = await axios.get(
          `https://fakestoreapi.com/products/${id}`
        );
        setProduct(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getProduct();
  }, [id]);
  const addToCart = () => {
    if (!product) return;
    Swal.fire({
      icon: "success",
      title: "Added to Cart!",
      text: `${product.title} has been added successfully.`,
      confirmButtonColor: "#802c6e",
    });
  };
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <ClipLoader color="#802c6e" size={60} />
      </div>
    );
  }

  return (
    <div className="container my-5">
      <Helmet>
        <title>{product.title} - Fake Store</title>
      </Helmet>

      <div className="card shadow-sm p-4">
        <div className="row g-4 align-items-center">
          <div className="col-md-4 text-center">
            <img
              src={product.image}
              alt={product.title}
              className="img-fluid"
              style={{ maxHeight: "300px", objectFit: "contain" }}
            />
          </div>
          <div className="col-md-8">
            <h2 className="mb-3">{product.title}</h2>
            <p className="text-muted">{product.category}</p>
            <p>{product.description}</p>
            <h3 className="text-primary fw-bold">${product.price}</h3>
            <button className="btn btn-primary mt-3" onClick={addToCart}>
              Add To Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}