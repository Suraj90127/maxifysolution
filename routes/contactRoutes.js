const express = require("express");
const router = express.Router();
const { submitContactForm, getAllContacts, deleteContact } = require("../controllers/contactController");
const multer = require("multer");
const path = require("path");
const { uploadPhoto } = require("../middlewares/uploadImages.js");
const { adminMiddleware } = require("../middleware/authMiddleware.js");

router.post("/contact", uploadPhoto.single("file"), submitContactForm);

router.get("/all",adminMiddleware, getAllContacts);

router.delete("/:id",adminMiddleware, deleteContact);

module.exports = router;
