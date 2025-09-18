const User = require("../models/user"); // chắc chắn bạn đã có /models/user.js
const bcrypt = require("bcrypt");

// Trang đăng ký
exports.registerGet = (req, res) => {
  res.render("register");
};

// Xử lý đăng ký
exports.registerPost = async (req, res) => {
  const { username, email, password, phone } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.render("register", { error: "Email already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, email, password: hashedPassword, phone });
    await user.save();
    req.session.userId = user._id;
    res.redirect("/");
  } catch (err) {
    res.render("register", { error: err.message });
  }
};

// Trang login
exports.loginGet = (req, res) => {
  res.render("login");
};

// Xử lý login
exports.loginPost = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.render("login", { error: "Invalid email or password" });
    }
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.render("login", { error: "Invalid email or password" });
    }
    req.session.userId = user._id;
    res.redirect("/");
  } catch (err) {
    res.render("login", { error: err.message });
  }
};

// Logout
exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) console.log(err);
    res.redirect("/auth/login");
  });
};

// Trang quên mật khẩu
exports.forgotGet = (req, res) => {
  res.render("forgot");
};

// Xử lý gửi reset (ở đây chỉ dummy, chưa gửi email)
exports.forgotPost = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.render("forgot", { error: "Email not found" });
    }
    // TODO: gửi email reset password
    res.render("forgot", {
      error: "Password reset feature not implemented yet",
    });
  } catch (err) {
    res.render("forgot", { error: err.message });
  }
};
