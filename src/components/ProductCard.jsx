import React, { useState } from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product, onAddToCart, theme = "light" }) => {
  // Ensure at least one variant option
  const variantsArray =
    product.variants && product.variants.length > 0
      ? product.variants
      : ["Default"];

  const [selectedVariant, setSelectedVariant] = useState(variantsArray[0]);
  const [isHovered, setIsHovered] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(true);
  const navigate = useNavigate();

  const isInStock =
    product.inStock === true ||
    (product.stockCount !== undefined && product.stockCount > 0) ||
    (product.rating?.count !== undefined && product.rating.count > 0);

  const handleAddToCart = () => {
    onAddToCart(product, selectedVariant);
  };

  const handleViewItem = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <article
      className={`card h-100 border-0 shadow-sm ${isHovered ? "shadow" : ""} ${
        theme === "dark" ? "bg-dark text-light" : ""
      }`}
      style={{
        transition: "all 0.2s ease",
        width: "100%", // responsive width
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-labelledby={`product-title-${product.id}`}
    >
      {/* Sale Badge */}
      {product.isOnSale && (
        <div className="position-absolute top-0 end-0 m-1">
          <span className="badge bg-danger py-1 px-2 fs-6">SALE</span>
        </div>
      )}

      {/* Product Image */}
      <div className="position-relative bg-light ratio ratio-1x1">
        {isImageLoading && (
          <div className="position-absolute top-50 start-50 translate-middle d-flex justify-content-center align-items-center w-100 h-100">
            <div
              className="spinner-border text-primary"
              style={{ width: "1.5rem", height: "1.5rem" }}
              role="status"
            >
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}
        <img
          src={product.image}
          alt={product.title}
          className={`img-fluid p-2 ${
            isImageLoading ? "opacity-0" : "opacity-100"
          }`}
          style={{
            objectFit: "contain",
            width: "100%",
            height: "100%",
            transition: "opacity 0.3s ease",
          }}
          onLoad={() => setIsImageLoading(false)}
          loading="lazy"
        />
      </div>

      {/* Card Body */}
      <div className="card-body d-flex flex-column p-2">
        {/* Title */}
        <h3
          id={`product-title-${product.id}`}
          className="card-title fw-semibold mb-2 lh-sm fs-6 fs-md-5"
          style={{ minHeight: "2.5em", overflow: "hidden" }}
        >
          {product.title}
        </h3>

        {/* Rating */}
        {product.rating && (
          <div className="d-flex align-items-center mb-2">
            <div
              className="d-flex me-1"
              aria-label={`Rating: ${product.rating.rate} out of 5 stars`}
            >
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={`fs-6 ${
                    i < Math.round(product.rating.rate)
                      ? "text-warning"
                      : theme === "dark"
                      ? "text-secondary"
                      : "text-muted"
                  }`}
                >
                  ★
                </span>
              ))}
            </div>
            <small className="text-muted fs-6">({product.rating.count})</small>
          </div>
        )}

        {/* Price */}
        <div className="d-flex align-items-baseline mb-2">
          <span
            className={`fw-bold fs-5 me-2 ${
              product.isOnSale ? "text-danger" : ""
            }`}
          >
            ${product.price.toFixed(2)}
          </span>
          {product.isOnSale && product.originalPrice && (
            <small className="text-muted text-decoration-line-through fs-6">
              ${product.originalPrice.toFixed(2)}
            </small>
          )}
        </div>

        {/* Variant Selector - Always visible */}
        <div className="mb-3">
          <select
            value={selectedVariant}
            onChange={(e) => setSelectedVariant(e.target.value)}
            className="form-select form-select-sm fs-6"
          >
            {variantsArray.map((variant, idx) => (
              <option key={idx} value={variant}>
                {variant}
              </option>
            ))}
          </select>
        </div>

        {/* View Item Button */}
        <button
          onClick={handleViewItem}
          className="btn btn-outline-secondary btn-sm mb-2 fs-6 py-1"
        >
          View Item
        </button>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={!isInStock}
          className={`btn btn-sm mt-auto fs-6 py-1 ${
            isInStock ? "btn-primary" : "btn-secondary"
          }`}
        >
          {isInStock ? (
            <>
              <i className="bi bi-cart-plus me-1"></i>
              Add to Cart
            </>
          ) : (
            "Out of Stock"
          )}
        </button>
      </div>
    </article>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    title: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    inStock: PropTypes.bool,
    stockCount: PropTypes.number,
    variants: PropTypes.arrayOf(PropTypes.string),
    rating: PropTypes.shape({
      rate: PropTypes.number,
      count: PropTypes.number,
    }),
    isOnSale: PropTypes.bool,
    originalPrice: PropTypes.number,
  }).isRequired,
  onAddToCart: PropTypes.func.isRequired,
  theme: PropTypes.oneOf(["light", "dark"]),
};

export default ProductCard;
