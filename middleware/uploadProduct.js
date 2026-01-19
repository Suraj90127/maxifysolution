const multer = require("multer");

// ============================
// ALL FILES → MEMORY STORAGE
// ============================
const storage = multer.memoryStorage();

// ============================
// FINAL MULTER INSTANCE
// ============================
module.exports = multer({
  storage: storage,
  limits: { fileSize: 1050 * 1024 * 1024 }, // 1GB
}).fields([
  { name: "image_file", maxCount: 1 },
  { name: "pdf_file", maxCount: 1 },
]);
