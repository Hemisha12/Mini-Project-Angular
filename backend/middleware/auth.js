import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
  try {
    let authHeader = req.headers.authorization;
    console.log("AUTH HEADER =>", authHeader);

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "Not Authorized, Login Again",
      });
    }

    // ✅ "Bearer " remove karo
    if (authHeader.startsWith("Bearer ")) {
      authHeader = authHeader.split(" ")[1];
    }

    // ✅ Double quotes remove karo (Thunder Client issue)
    const token = authHeader.replace(/"/g, "");

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.id;
    next();
  } catch (error) {
    console.log("JWT ERROR =>", error.message);
    res.status(401).json({ success: false, message: "Invalid Token" });
  }
};

export default authMiddleware;
