const Blog = require("../models/Blog");
const axios = require("axios");
const FormData = require("form-data");
const sanitizeHtml = require("sanitize-html");

/* ======================================
   IMG BB UPLOAD
====================================== */
const uploadToImgBB = async (fileBuffer) => {
  const base64Image = fileBuffer.toString("base64");

  const formData = new FormData();
  formData.append("image", base64Image);

  const upload = await axios.post(
    `https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`,
    formData,
    { headers: formData.getHeaders() }
  );

  return upload.data.data.url;
};

/* ======================================
   SANITIZE CONFIG (USE EVERYWHERE)
====================================== */
const sanitizeConfig = {
  allowedTags: [
    "p", "br", "strong", "b", "em", "i", "u",
    "ul", "ol", "li",
    "h1", "h2", "h3", "h4", "h5", "h6",
    "blockquote", "code", "pre",
    "img", "a", "span", "div"
  ],
  allowedAttributes: {
    a: ["href", "target", "rel"],
    img: ["src", "alt", "title", "width", "height", "loading", "style"],
    "*": ["style", "class"]
  },
  allowedSchemes: ["http", "https", "data"],
};

/* ======================================
   CREATE BLOG
====================================== */
exports.createBlog = async (req, res) => {
  try {
    let { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title & content are required" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Image file is required" });
    }

    // ✅ SANITIZE BUT KEEP HTML
    const cleanContent = sanitizeHtml(content, sanitizeConfig);

    const imageUrl = await uploadToImgBB(req.file.buffer);

    const blog = await Blog.create({
      title,
      content: cleanContent,
      image: imageUrl,
    });

    res.status(201).json({
      message: "Blog created successfully",
      blog,
    });

  } catch (error) {
    res.status(500).json({
      message: "Error creating blog",
      error,
    });
  }
};

/* ======================================
   GET ALL BLOGS
====================================== */
exports.getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Error fetching blogs", error });
  }
};

/* ======================================
   GET SINGLE BLOG
====================================== */
exports.getSingleBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }
    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: "Error fetching blog", error });
  }
};

/* ======================================
   UPDATE BLOG
====================================== */
exports.updateBlog = async (req, res) => {
  try {
    let { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title & content are required" });
    }

    // ✅ SAME SANITIZE RULE AS CREATE
    const cleanContent = sanitizeHtml(content, sanitizeConfig);

    let updatedData = {
      title,
      content: cleanContent,
    };

    if (req.file) {
      updatedData.image = await uploadToImgBB(req.file.buffer);
    }

    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.json({
      message: "Blog updated successfully!",
      blog,
    });

  } catch (error) {
    res.status(500).json({
      message: "Error updating blog",
      error,
    });
  }
};

/* ======================================
   DELETE BLOG
====================================== */
exports.deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.json({ message: "Blog deleted successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting blog", error });
  }
};

exports.getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Error fetching blogs", error });
  }
};


exports.getSingleBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: "Error fetching blog", error });
  }
};
