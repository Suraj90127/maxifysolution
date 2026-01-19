const jwt = require("jsonwebtoken");

exports.adminMiddleware = (req, res, next) => {
  try {
    // ADMIN TOKEN ONLY
    const token = req.cookies?.admin_token;

    if (!token) {
      return res.status(401).json({ message: "Unauthorized - No admin token" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded.role || decoded.role !== "admin") {
      return res.status(403).json({ message: "Access denied - Admins only" });
    }

    req.user = decoded; // { id, role: "admin" }
    next();

  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired admin token" });
  }
};
