const {generateToken} = require("../configurations/passport_config");
const User = require("../models/userSchema");
const FRONTEND = process.env.FRONTEND_ORIGIN;

const manualLogin = (req, res) => {
    const token = generateToken(req.user);
    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.json({
      success: true,
      message: "Login successful",
      user: { id: req.user._id, email: req.user.email },
    });
}
// const manualLogin = (req, res) => {
//     const token = generateToken(req.user);

//     console.log("========== LOGIN DEBUG ==========");
//     console.log("User:", req.user?._id);
//     console.log("Generated token:", !!token);

//     res.cookie("token", token, {
//       httpOnly: true,
//       secure: true,
//       sameSite: "lax",
//       path: "/",
//       maxAge: 7 * 24 * 60 * 60 * 1000,
//     });

//     console.log("Set-Cookie header:", res.getHeader("Set-Cookie"));
//     console.log("=================================");

//     res.json({
//       success: true,
//       message: "Login successful",
//       user: { id: req.user._id, email: req.user.email },
//     });
// };
const register = async (req, res) => {
  //destructure the email , name , password from req.body
  const { email, name, password } = req.body;
  try {
    //find the user based on the email
    let user = await User.findOne({ email });
    //if user found then user already exist not need to again make an account
    if (user)
      return res.status(400).json({ message: "Account already exists" });
    //hash the password and store in the database
    const hash = await bcrypt.hash(password, 10);
    user = await User.create({ email, name, password: hash });

    //make a jwt token based on the info provided
    const token = generateToken(user);
    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "Registration successful",
      user: { id: user._id, email: user.email },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

const checkuser = async (req, res) => {
  //find the user by ID
  const user = await User.findById(req.user.id).select("-password");
  //if ID not found then the user is not logged in
  res.status(200).json({ loggedIn: true, user });
}

const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password -__v");
    if (users.length === 0)
      return res.status(200).json({ success: true, users: [] });

    return res.status(200).json({ success: true, users });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Internal error" });
  }
}

const googleCallback = (req, res) => {
    const token = generateToken(req.user);
    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });
    res.redirect(`${FRONTEND}/home`);
}

const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
  });
  res.json({ success: true, message: "Logged out successfully" });
}

module.exports = {
    manualLogin ,
    register ,
    checkuser ,
    googleCallback ,
    logout,
    getUsers
};