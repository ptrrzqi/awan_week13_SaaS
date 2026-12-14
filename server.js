require("dotenv").config();
const express = require("express");

const app = express();
const PORT = process.env.PORT || 8000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173";

app.use((_, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", CORS_ORIGIN);
  next();
});

app.get("/api/hello", (_, res) => {
  res.json({ message: "Hello from Backend" });
});

app.listen(PORT, () => console.log(`Backend running on :${PORT}`));
