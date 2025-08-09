const express = require("express");
const app = express();
const port = 5000;
const cors = require("cors");
app.use(cors());

const products = require("./data");

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend API running");
});

// GET /products - return all products, optionally filter by category
app.get("/products", (req, res) => {
  const category = req.query.category;

  if (category) {
    const filtered = products.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
    return res.json(filtered);
  }

  res.json(products);
});

// GET /products/:id - Return product by ID
app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});

// POST /products - Add a new product
app.post("/products", (req, res) => {
  const {
    title,
    price,
    description,
    category,
    stockCount,
    variants,
    image,
    rating,
  } = req.body;

  // Basic validation
  if (!title || typeof title !== "string") {
    return res
      .status(400)
      .json({ message: "Title is required and must be a string" });
  }
  if (typeof price !== "number" || price <= 0) {
    return res.status(400).json({ message: "Price must be a positive number" });
  }
  if (!category || typeof category !== "string") {
    return res
      .status(400)
      .json({ message: "Category is required and must be a string" });
  }
  if (!description || typeof description !== "string") {
    return res
      .status(400)
      .json({ message: "Description is required and must be a string" });
  }
  if (stockCount !== undefined && typeof stockCount !== "number") {
    return res
      .status(400)
      .json({ message: "stockCount must be a number if provided" });
  }

  const newId = products.length ? products[products.length - 1].id + 1 : 1;
  const newProduct = {
    id: newId,
    title,
    price,
    description,
    category,
    stockCount: stockCount ?? 0,
    variants: variants ?? [],
    image: image ?? "",
    rating: rating ?? { rate: 0, count: 0 },
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
