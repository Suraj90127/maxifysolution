const express = require("express");
const router = express.Router();


const { adminMiddleware } = require("../middleware/authMiddleware");


const { loginUser, getProfile, logoutUser, getAllUsers, deleteUser,  } = require("../controllers/usercontroller");


router.post("/login", loginUser);

router.get("/me", adminMiddleware, getProfile); 

router.post("/logout", adminMiddleware, logoutUser);    

router.get("/users", adminMiddleware, getAllUsers);

router.delete("/users/:id", adminMiddleware, deleteUser);

module.exports = router;
