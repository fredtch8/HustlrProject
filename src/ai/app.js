import React, { useState } from "react";
import products from "./products";

const OPENAI_API_KEY = "";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [filterPrice, setFilterPrice] = useState("");
  const [filterMinRating, setFilterMinRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Filter products based on current filters
  const filteredProducts = products.filter((p) => {
    const categoryMatch =
      filterCategory === "" ||
      p.category.toLowerCase() === filterCategory.toLowerCase();
    const priceMatch = filterPrice === "" || p.price <= parseFloat(filterPrice);
    const ratingMatch = p.rating >= filterMinRating;
    return categoryMatch && priceMatch && ratingMatch;
  });

  // Call OpenAI API to parse natural language query into filters
  const handleNLPQuery = async () => {
    setLoading(true);
    setError(null);

    const prompt = `
You are a helpful assistant. Extract filters from the user's query about products.
Available filters: category, max_price, min_rating.
Return a JSON object with these fields. If a filter is not mentioned, set it to null.

User query: "${searchQuery}"

Respond ONLY with JSON.
`;

    try {
      const response = await fetch(
        "https://api.openai.com/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${OPENAI_API_KEY}`,
          },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
            max_tokens: 100,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        // OpenAI API error (e.g. 429 quota exceeded, 401 invalid key)
        setError(
          data.error?.message ||
            `OpenAI API error: HTTP ${response.status} ${response.statusText}`
        );
        setLoading(false);
        return;
      }

      // Extract JSON from the AI response (some responses have extra text)
      const rawContent = data.choices[0].message.content.trim();
      // Use regex to find JSON substring if needed
      const jsonMatch = rawContent.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        setError("Failed to extract JSON from OpenAI response.");
        setLoading(false);
        return;
      }
      const filters = JSON.parse(jsonMatch[0]);

      setFilterCategory(filters.category || "");
      setFilterPrice(filters.max_price || "");
      setFilterMinRating(filters.min_rating || 0);
    } catch (err) {
      setError("Failed to parse or fetch search query.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>Product Catalog with NLP Search</h1>

      <div style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder='Try: "running shoes under 100 with good reviews"'
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ width: "70%", marginRight: 10, padding: 6 }}
        />
        <button onClick={handleNLPQuery} disabled={loading || !searchQuery}>
          {loading ? "Searching..." : "Search"}
        </button>
        {error && <p style={{ color: "red", marginTop: 10 }}>{error}</p>}
      </div>

      <div style={{ marginBottom: 10 }}>
        <b>Active Filters:</b>{" "}
        <span>
          Category: {filterCategory || "Any"}, Max Price: {filterPrice || "Any"}
          , Min Rating: {filterMinRating || 0}
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: 20,
        }}
      >
        {filteredProducts.length === 0 && <p>No products found.</p>}
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: 8,
              padding: 15,
            }}
          >
            <h3>{product.name}</h3>
            <p>
              <b>Category:</b> {product.category}
            </p>
            <p>{product.description}</p>
            <p>
              <b>Price:</b> ${product.price}
            </p>
            <p>
              <b>Rating:</b> {product.rating} ⭐
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
