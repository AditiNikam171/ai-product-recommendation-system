import React, { useState } from "react";
import PreferenceInput from "./PreferenceInput";
import ProductList from "./ProductList";
import products from "./products";
import "./App.css";

function App() {
  const [recommendedProducts, setRecommendedProducts] = useState([]);

  const getRecommendation = (preference) => {

    const pref = preference.toLowerCase();

    let filtered = products;

    // category filter
    if (pref.includes("phone")) {
      filtered = filtered.filter((p) => p.category === "phone");
    }

    if (pref.includes("laptop")) {
      filtered = filtered.filter((p) => p.category === "laptop");
    }

    // price filter
    const priceMatch = pref.match(/\d+/);
    if (priceMatch) {
      const maxPrice = parseInt(priceMatch[0]);
      filtered = filtered.filter((p) => p.price <= maxPrice);
    }

    setRecommendedProducts(filtered);
  };

  return (
    <div className="App">
      <h1>AI Product Recommendation System</h1>

      <PreferenceInput getRecommendation={getRecommendation} />

      <ProductList products={recommendedProducts} />
    </div>
  );
}

export default App;