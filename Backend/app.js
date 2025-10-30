const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

const app = express();

// Middlewares
app.use(bodyParser.json());
app.use(cors());

// Routes — require first

const loginRoutes = require("./routes/login.routes");

const installRoutes = require("./routes/install.Routes");
const userRoutes = require("./routes/user.Routes");
const orderRoutes = require("./routes/order.Routes");
const addressRoutes = require("./routes/address.Routes"); // ✅ correct
const productRoutes = require("./routes/product.Routes"); // ✅ correct
const productDetailRoutes = require("./routes/productDetail.Routes"); // ✅ correct
const categoryRoutes = require("./routes/category.Routes");

// Mount routes
app.use("/api", installRoutes);
app.use("/api", userRoutes);
app.use("/api", orderRoutes);
app.use("/api", addressRoutes); // ✅ must use after require
app.use("/api", loginRoutes);
app.use("/api", productRoutes); // ✅ must use after require
app.use("/api", productDetailRoutes); // ✅ must use after require
app.use("/api", categoryRoutes);


// Test root endpoint
app.get("/", (req, res) => {
  res.send("Habesha Cookies Delivery API Running 🚀");
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;
// give me the api
// http://localhost:3000/api