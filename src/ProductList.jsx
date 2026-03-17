import React from "react";

const ProductList = ({ products }) => {
  return (
    <div className="product-container">

      <h2>Recommended Products</h2>

      {products.length === 0 ? (
        <p>No products found</p>
      ) : (
        products.map((product) => (
          <div className="product-card" key={product.id}>
            <h4>{product.name}</h4>
            <p>Price: ${product.price}</p>
            <p>Category: {product.category}</p>
          </div>
        ))
      )}

    </div>
  );
};

export default ProductList;