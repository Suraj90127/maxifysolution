const User = require("../models/UserModel");
const TempUser = require("../models/TempUser");
const bcrypt = require("bcrypt");
const createToken = require("../utils/createToken");

// Normalize email
function normalizeEmail(email) {
  if (!email) return null;
  return email.trim().toLowerCase();
}



// // exports.registerAdminDirect = async (req, res) => {
// //   try {
// //     let {
// //       firstname,
// //       lastname,
// //       email,
// //       mobile,
// //       password,
// //     } = req.body;

// //     email = normalizeEmail(email);

// //     if (!firstname || !lastname || !email || !mobile || !password) {
// //       return res.status(400).json({ message: "All fields required." });
// //     }

// //     if (await User.findOne({ email }))
// //       return res.status(400).json({ message: "Email already exists." });

// //     if (await User.findOne({ mobile }))
// //       return res.status(400).json({ message: "Mobile already exists." });

// //     const hashed = await bcrypt.hash(password, 10);

// //     const referralCode =
// //       firstname.toLowerCase() + "-" + Math.random().toString(36).substring(2, 7);

// //     const FRONTEND = process.env.FRONTEND || "http://localhost:5173";

// //     const user = await User.create({
// //       firstname,
// //       lastname,
// //       email,
// //       mobile,
// //       password: hashed,
// //       role: "admin",
// //       is_verified: true,   // 🔥 Direct verified
// //       i_agree: true,
// //       referral_code: referralCode,
// //       referral_link: `${FRONTEND}/register?ref=${referralCode}`,
// //       credit: 0,
// //       referrals_count: 0,
// //       profile_complete: false
// //     });

// //     res.status(201).json({
// //       message: "Admin registered successfully (No OTP)",
// //       user
// //     });

// //   } catch (err) {
// //     res.status(500).json({ message: err.message });
// //   }
// // };




// // exports.registerUser = async (req, res) => {
// //   try {
// //     let {
// //       firstname,
// //       lastname,
// //       email,
// //       mobile,
// //       password,
// //       i_agree,
// //       referral_code,
// //     } = req.body;

// //     email = normalizeEmail(email);

// //     if (!firstname || !lastname || !email || !mobile || !password)
// //       return res.status(400).json({ message: "All fields required." });

// //     if (!i_agree)
// //       return res.status(400).json({ message: "You must agree." });

// //     if (await User.findOne({ email }))
// //       return res.status(400).json({ message: "Email already exists." });

// //     if (await User.findOne({ mobile }))
// //       return res.status(400).json({ message: "Mobile already exists." });

// //     // Validate referral code
// //     if (referral_code) {
// //       referral_code = referral_code.trim();
// //       const isValid = await User.findOne({ referral_code });

// //       if (!isValid)
// //         return res.status(400).json({ message: "Invalid referral code." });
// //     } else {
// //       referral_code = "";
// //     }

// //     // Generate OTP
// //     const otp = Math.floor(100000 + Math.random() * 900000).toString();

// //     // Save Temp User
// //     await TempUser.findOneAndUpdate(
// //       { email },
// //       {
// //         firstname,
// //         lastname,
// //         email,
// //         mobile,
// //         password,
// //         referral_code,
// //         otp,
// //         otp_expires: Date.now() + 5 * 60 * 1000,
// //       },
// //       { upsert: true, new: true }
// //     );

// //     await sendAccountVerificationOTP(email, otp);

// //     console.log(otp)

// //     return res.status(200).json({  message: "OTP sent to mail successfully." });

// //   } catch (err) {
// //     console.log(err);
// //     return res.status(500).json({ message: err.message });
// //   }
// // };

// exports.verifyOTP = async (req, res) => {
//   try {
//     const { otp } = req.body;

//     const tempUser = await TempUser.findOne({ otp });

//     if (!tempUser)
//       return res.status(400).json({ message: "Invalid OTP." });

//     if (Date.now() > tempUser.otp_expires)
//       return res.status(400).json({ message: "OTP expired." });

//     const hashed = await bcrypt.hash(tempUser.password, 10);

//     const myReferralCode =
//       tempUser.firstname.toLowerCase() + "-" + Math.random().toString(36).substring(2, 7);

//     const FRONTEND = process.env.FRONTEND || "http://localhost:5173";
//     const referralLink = `${FRONTEND}/register?ref=${myReferralCode}`;

//     const newUser = await User.create({
//       firstname: tempUser.firstname,
//       lastname: tempUser.lastname,
//       email: tempUser.email,
//       mobile: tempUser.mobile,
//       password: hashed,
//       referral_code: myReferralCode,
//       referral_link: referralLink,
//       ref_by: tempUser.referral_code,
//       credit: 0,
//       referrals_count: 0,
//       role: "admin",
//       is_verified: true,
//       i_agree: true,
//     });

//     // Referral Logic
//     if (tempUser.referral_code && tempUser.referral_code !== "") {
//       const referrer = await User.findOne({ referral_code: tempUser.referral_code });

//       if (referrer) {
//         await User.findByIdAndUpdate(referrer._id, {
//           $inc: { credit: 50, referrals_count: 1 },
//         });
//       }
//     }

//     await TempUser.deleteOne({ email: tempUser.email });

//     return res.status(201).json({
//       message: "OTP verified — Account created!",
//       user_id: newUser._id,
//       referral_link: referralLink,
//     });

//   } catch (err) {
//     console.log(err);
//     return res.status(500).json({ message: err.message });
//   }
// };




exports.loginUser = async (req, res) => {
  try {
    let { login, password } = req.body;


    if (!login || !password)
      return res.status(400).json({ message: "Login email and phone   required." });

    login = login.toString().trim().toLowerCase();

    const user = await User.findOne({
      $or: [{ email: login }, { mobile: login }],
    });

    if (!user)
      return res.status(400).json({ message: "Invalid login." });

    if (!user.is_verified)
      return res.status(403).json({ message: "OTP verification required." });

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(400).json({ message: "Invalid credentials." });

    const token = createToken({ id: user._id, role: user.role });

    // 🔥 NEW TOKEN NAME HERE
    res.cookie("admin_token", token, {
      httpOnly: true,
      sameSite: "strict",
      secure: false,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({ message: "Login successful", user });

  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};




exports.logoutUser = (req, res) => {
  res.clearCookie("admin_token");
  return res.status(200).json({ message: "Logged out successfully." });
};




exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};




exports.completeProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const {
      dial_code,
      country_name,
      country_code,
      city,
      state,
      zip,
      address,
    } = req.body;

    let profile_image = req.file ? `/uploads/${req.file.filename}` : "";

    const forbidden = ["email", "mobile", "password", "role"];

    for (let f of forbidden) {
      if (req.body[f])
        return res.status(400).json({ message: `${f} cannot be updated.` });
    }

    const update = {
      dial_code,
      country_name,
      country_code,
      city,
      state,
      zip,
      address,
      profile_complete: true,
    };

    if (profile_image) update.profile_image = profile_image;

    const updatedUser = await User.findByIdAndUpdate(userId, update, {
      new: true,
    }).select("-password");

    res.status(200).json({
      message: "Profile updated successfully.",
      user: updatedUser,
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};




exports.changePassword = async (req, res) => {
  try {
    const userId = req.user.id;
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword)
      return res.status(400).json({ message: "Both passwords required." });

    const user = await User.findById(userId);

    if (!user)
      return res.status(404).json({ message: "User not found." });

    const isMatch = await bcrypt.compare(oldPassword, user.password);

    if (!isMatch)
      return res.status(400).json({ message: "Old password incorrect." });

    const hashed = await bcrypt.hash(newPassword, 10);

    user.password = hashed;
    await user.save();

    res.status(200).json({ message: "Password changed successfully." });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



exports.getAllUsers = async (req, res) => {
  try {
    // Only admin allowed
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied - Admin only" });
    }

    const users = await User.find().select("-password");

    res.status(200).json({
      message: "Users fetched successfully",
      total: users.length,
      users,
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



// ======================================================
// DELETE USER (ADMIN ONLY)
// ======================================================
exports.deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;

    // Only admin allowed
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied - Admin only" });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    await User.findByIdAndDelete(userId);

    res.status(200).json({ message: "User deleted successfully." });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
