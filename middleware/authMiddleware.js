const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      res.locals.isLoggedIn = false;
      return next(); 
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    res.locals.isLoggedIn = true;
    next();
  } catch (error) {
    res.locals.isLoggedIn = false;
    next();
  }
};

module.exports = authMiddleware;

