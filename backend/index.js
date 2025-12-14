require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/order");
const adminRoutes= require("./routes/admin");

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

// middleware
app.use(cors());
app.use(express.json());


// routes
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin", adminRoutes); 

app.get("/", (req, res) => {
  res.send("Backend + Database connected!");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
