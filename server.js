const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const path = require("path");
require("dotenv").config();

const contactRoutes = require("./routes/contactRoutes");
const blogRoutes = require("./routes/blogRoutes");
const userRoutes = require("./routes/userRoutes");
const dbConnect = require("./coonfig/dbConnection");

const app = express();
const PORT = process.env.PORT || 5000;

/* =======================
   DB
======================= */
dbConnect();

/* =======================
   CORS
======================= */
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:3001",
      "http://localhost:5173",
       "https://maxifysolution.com",
      "https://www.maxifysolution.com"
    ],
    credentials: true,
  })
);

/* =======================
   MIDDLEWARE
======================= */
app.use(express.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

/* =======================
   API ROUTES
======================= */
app.use("/api/contacts", contactRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/admin", userRoutes);

/* =======================
   ADMIN DASHBOARD
======================= */
app.use("/admin", express.static(path.join(__dirname, "dashbord/dist")));

app.get("/admin/*", (req, res) => {
  res.sendFile(
    path.join(__dirname, "dashbord/dist/index.html")
  );
});

/* =======================
   USER FRONTEND
======================= */
app.use(express.static(path.join(__dirname, "frontend/build")));

/* 🔥 React Router Refresh Fix (LAST ROUTE) */
app.get("*", (req, res) => {
  res.sendFile(
    path.join(__dirname, "frontend/build/index.html")
  );
});

/* =======================
   SERVER
======================= */
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
