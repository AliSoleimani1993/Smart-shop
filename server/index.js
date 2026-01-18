const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const products = [
  {
    id: 1,
    name: "Bluetooth Speaker",
    price: 79,
    image: "https://images.pexels.com/photos/63703/pexels-photo-63703.jpeg"
  },
  {
    id: 2,
    name: "Wireless Mouse",
    price: 49,
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04"
  },
  {
    id: 3,
    name: "Mechanical Keyboard",
    price: 129,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
  }
];


app.get("/products", (req, res) => {
  res.json(products);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
