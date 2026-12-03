const jwt = require("jsonwebtoken");

const fetchUser = (req, res, next) => {
  const authHeader = req.header("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      error: "Please authenticate using a valid token",
    });
  }

  const token = authHeader.replace("Bearer ", "");
  if (!token) {
    return res.status(401).json({
      success: false,
      error: "Please authenticate using a valid token",
    });
  }

  try {
    const data = jwt.verify(token, process.env.JWT_SECRET);
    req.user = data.userId;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        error: "Token expired, please log in again",
      });
    }
    return res.status(401).json({
      success: false,
      error: "Please authenticate using a valid token",
    });
  }
};

module.exports = fetchUser;