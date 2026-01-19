const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

/* ============================================================
   1️⃣ ACCOUNT VERIFICATION OTP  (REGISTER)
   ============================================================ */
exports.sendAccountVerificationOTP = async (email, otp) => {
  try {
    await transporter.sendMail({
      from: `"Maxify Solution" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Verify Your Maxify Solution Account",
      html: `
        <div style="font-family:Arial; padding:20px;">
          <h2 style="color:#003366;">Welcome to Maxify Solution 🎉</h2>
          <p>Use the OTP below to verify your account:</p>

          <h1 style="color:#003366; letter-spacing:4px;">${otp}</h1>

          <p>This OTP is valid for <strong>5 minutes</strong>.</p>

          <br>
          <p>Regards,<br><strong>Maxify Solution Team</strong></p>
        </div>
      `
    });

    return true;
  } catch (err) {
    console.log("Verification OTP Email Error:", err);
    return false;
  }
};


/* ============================================================
   2️⃣ PASSWORD RESET OTP  (FORGOT PASSWORD)
   ============================================================ */
exports.sendResetPasswordOTP = async (email, otp) => {
  try {
    await transporter.sendMail({
      from: `"Maxify Solution" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Reset Your Password – OTP Inside",
      html: `
        <div style="font-family:Arial; padding:20px;">
          <h2 style="color:#C21807;">Password Reset Request</h2>
          <p>Please use the OTP below to reset your Maxify Solution password:</p>

          <h1 style="color:#C21807; letter-spacing:4px;">${otp}</h1>

          <p>If you did NOT request this, please ignore this email.</p>
          <p>OTP expires in <strong>5 minutes</strong>.</p>

          <br>
          <p>Regards,<br><strong>Maxify Solution Support</strong></p>
        </div>
      `
    });

    return true;
  } catch (err) {
    console.log("Password Reset OTP Email Error:", err);
    return false;
  }
};


/* ============================================================
   3️⃣ UNIVERSAL MAIL SENDER FOR SUBSCRIBERS
   ============================================================ */
exports.sendGeneralEmail = async ({ email, subject, message }) => {
  try {
    await transporter.sendMail({
      from: `"Maxify Solution" <${process.env.EMAIL_USER}>`,
      to: email,
      subject,
      html: `
        <div style="font-family: Arial; padding: 10px;">
          <h2>${subject}</h2>
          <p>${message}</p>
          <br/>
          <p>Regards,<br/><strong>Maxify Solution</strong></p>
        </div>
      `
    });

  } catch (err) {
    console.log("General Email Send Error:", err);
  }
};
