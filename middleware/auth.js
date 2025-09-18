// middleware/auth.js

// Kiểm tra người dùng đã đăng nhập chưa
function ensureAuth(req, res, next) {
  if (req.session && req.session.userId) {
    return next();
  } else {
    res.redirect("/auth/login");
  }
}

// Kiểm tra người dùng chưa đăng nhập
function ensureGuest(req, res, next) {
  if (req.session && req.session.userId) {
    res.redirect("/");
  } else {
    return next();
  }
}

module.exports = {
  ensureAuth,
  ensureGuest,
};
