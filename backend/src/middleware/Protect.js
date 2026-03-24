import jwt from "jsonwebtoken";
import User from "../modals/user.modal.js";

export const protect = async (req, res, next) => {
  try {
    console.log("COOKIES:", req.cookies); // 👈 add this

    const token = req.cookies.token;

    if (!token)
      return res.status(401).json({
        message: "Not logged in",
      });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);

    if (!user)
      return res.status(401).json({
        message: "User not found",
      });

    req.user = user;

    next();
  } catch (err) {
    console.log("PROTECT ERROR:", err); // 👈 IMPORTANT
    res.status(401).json({
      message: "Invalid token",
    });
  }
};
