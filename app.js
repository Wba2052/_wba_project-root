require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const expressLayouts = require("express-ejs-layouts");
const session = require("./config/session");

const app = express();

// MongoDB
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/inventory_db", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.use(session);
app.use(express.static(path.join(__dirname, "public")));

// EJS & Layouts
app.use(expressLayouts);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.set("layout", "partials/layout");

// Gắn session vào locals
app.use((req, res, next) => {
  res.locals.session = req.session;
  next();
});

// Routes
app.use("/", require("./routes/index"));
app.use("/auth", require("./routes/auth"));
app.use("/products", require("./routes/products"));
app.use("/suppliers", require("./routes/suppliers"));

// 404
app.use((req, res) => res.status(404).send("Page Not Found"));

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
