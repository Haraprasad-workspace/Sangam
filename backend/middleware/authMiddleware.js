const jwt = require("jsonwebtoken");
const User = require("../models/userSchema");

const verifyJWT = (req, res, next) => {
  //fetch token from cookies
  const token = req.cookies.token;
  //if token not found then the user is not authenticated
  if (!token)
    return res.status(401).json({ message: "No token, not authenticated" });

  try {
    //decode the jwt token in the cookies with the help of jwt secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    //assign the decoded string to req.user

    req.user = decoded; // attach user info to request
    next();
  } catch (err) {
    console.log("JWT verification failed:", err.message);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

const isadmin = async (req, res, next) => {
  try {
    const userid = req.user.id;
    const user = await User.findById(userid);

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid or expired token" });
    }

    if (user.email === "haraprasadmahapatra223@gmail.com") {
      return next();
    }

    return res
      .status(403)
      .json({ success: false, message: "Admin id required" });
  } catch (err) {
    console.error("Admin check failed:", err);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

module.exports = {verifyJWT , isadmin}