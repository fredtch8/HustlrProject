const products = [
  {
    id: 1,
    title: "Classic T-Shirt",
    price: 19.99,
    description:
      "A comfortable and stylish classic T-shirt made from 100% cotton.",
    category: "men's clothing",
    image: "https://example.com/images/tshirt.jpg",
    rating: { rate: 4.5, count: 120 },
    stockCount: 120, // number of items in stock
  },
  {
    id: 2,
    title: "Sneakers",
    price: 49.99,
    description:
      "Durable sneakers for everyday wear with great cushioning and grip.",
    category: "footwear",
    image: "https://example.com/images/sneakers.jpg",
    rating: { rate: 4.2, count: 85 },
    stockCount: 0, // out of stock
  },
];

module.exports = products;
