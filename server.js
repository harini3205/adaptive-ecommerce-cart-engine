const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const morgan = require("morgan");
const connectDB = require("./config/db");
const cartRoutes=require("./routes/cartRoutes");
const userRoutes = require("./routes/userRoutes");
dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));
app.use("/api/cart",cartRoutes);
app.use("/api/users", userRoutes);
// Test Route
app.get("/", (req, res) => {
  res.send("Shopping Cart API is Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});