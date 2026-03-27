"use client"
import React, { useEffect, useState } from "react";

export default function ProductDetail({id}){
const [product, setProduct] = useState([]);
  console.log(id)

  useEffect(() => {
    fetch(`https://homework-api.noevchanmakara.site/api/v1/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.payload) {
          setProduct(data.payload);
        }
      });
  }, []);
  console.log(product)
  return (
    <div>
      <h1>{product.productId}</h1>
      <p>{product.name}</p>
      <p>{product.description}</p>
    </div>
  );
}
