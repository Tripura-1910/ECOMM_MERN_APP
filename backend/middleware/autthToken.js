const jwt = require('jsonwebtoken');

async function authToken(req, res, next) {
  try {

    // 1. Correct token extraction
    const token =
      req.cookies?.token ||
      req.headers["authorization"]?.split(" ")[1];   // Bearer <token>

    console.log("Token from request:", token);

    // 2. No token
    if (!token) {
      return res.status(401).json({
        message: "Please login!",
        success: false,
        error: true,
      });
    }

    // 3. Verify token safely
    jwt.verify(token, process.env.TOKEN_SECRET_KEY, (err, decoded) => {

      if (err || !decoded) {
        console.log("Token verification error:", err);

        return res.status(401).json({
          message: "Invalid or expired token",
          success: false,
          error: true,
        });
      }

      console.log("decoded", decoded);

      // 4. Attach user id
      req.userId = decoded._id || decoded.id;

      next();
    });

  } catch (err) {
    return res.status(500).json({
      message: err.message || "Auth failed",
      success: false,
      error: true,
    });
  }
}

module.exports = authToken;