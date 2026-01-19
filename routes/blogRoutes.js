// routes/blogRoutes.js
const express = require("express");
const upload = require("../middleware/upload");
const { createBlog, getBlogs, getSingleBlog, updateBlog, deleteBlog } = require("../controllers/blogController");
const { adminMiddleware } = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/create",adminMiddleware, upload.single("image"), createBlog);
router.get("/admin/blogs",adminMiddleware, getBlogs);
router.get("/admin/getsingleblog/:id",adminMiddleware, getSingleBlog);
router.put("/update/:id",adminMiddleware, upload.single("image"), updateBlog);
router.delete("/delete/:id",adminMiddleware, deleteBlog);

// user //
router.get("/blogs", getBlogs);
router.get("/getsingleblog/:id", getSingleBlog);


module.exports = router;
