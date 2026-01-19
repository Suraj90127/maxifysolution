const multer = require("multer");

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 4 * 1024 * 1024 * 1024, // 4GB
  },
});

module.exports = upload.any();   // ✅ VERY IMPORTANT
