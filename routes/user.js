const express = require("express");
const router = express.Router();
const User = require("../models/user");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const userController = require("../controllers/users.js");


router.route("/signup")
.get(userController.renderSignupForm)
.post(wrapAsync(userController.signup));


router.route("/login")
  .get(userController.renderLoginForm)
  .post(
   passport.authenticate("local", {
  failureRedirect: "/login",
  failureFlash: "Invalid username or password",
}),

userController.login
  );



router.get("/logout",userController.logout);

const crypto = require("crypto");
const nodemailer = require("nodemailer");

// Show forgot password form
router.get("/forgot", (req, res) => {
  res.render("users/forgot");
});

// Handle forgot password
router.post("/forgot", async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    req.flash("error", "No account with that email exists");
    return res.redirect("/forgot");
  }

  const token = crypto.randomBytes(20).toString("hex");

  user.resetPasswordToken = token;
  user.resetPasswordExpires = Date.now() + 3600000; // 1 hour

  await user.save();

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get("host")}`;
const resetURL = `${baseUrl}/reset/${token}`;

  await transporter.sendMail({
    to: user.email,
    from: process.env.EMAIL_USER,
    subject: "WanderLust Password Reset",
    text: `You requested a password reset.\n\nClick here:\n${resetURL}`,
  });

  req.flash("success", "Password reset link sent to your email");
  res.redirect("/login");
});

// Show reset form
router.get("/reset/:token", async (req, res) => {
  const user = await User.findOne({
    resetPasswordToken: req.params.token,
    resetPasswordExpires: { $gt: Date.now() },
  });

  if (!user) {
    req.flash("error", "Token is invalid or expired");
    return res.redirect("/forgot");
  }

  res.render("users/reset", { token: req.params.token });
});

// Handle password reset
router.post("/reset/:token", async (req, res,next) => {
  const user = await User.findOne({
    resetPasswordToken: req.params.token,
    resetPasswordExpires: { $gt: Date.now() },
  });

  if (!user) {
    req.flash("error", "Token is invalid or expired");
    return res.redirect("/forgot");
  }

  await user.setPassword(req.body.password);
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  req.login(user, err => {
    if (err) return next(err);
    req.flash("success", "Password reset successful");
    res.redirect("/listings");
  });
});

module.exports = router;