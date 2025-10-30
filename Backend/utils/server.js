// server.js
import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";

import userRoutes from "./routes/userRoutes.js";
import installRoutes from "./routes/installRoutes.js";

dotenv.config();

const app = express();
app.use(bodyParser.json());

// Routes
app.use("/api/users", userRoutes);
app.use("/api/install", installRoutes);

app.get("/", (req, res) => {
  res.send("Habesha Cookies Delivery API Running 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));