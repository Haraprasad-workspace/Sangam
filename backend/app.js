const express = require("express");
const app = express();
const cors = require("cors");
const cookieParser = require("cookie-parser");
const compression = require("compression");
const helmet = require("helmet");

require("dotenv").config();

app.use(compression());
app.use(helmet());
// JSON parser
app.use(express.json());
app.use(cookieParser());


// passport setup
const { passport} = require("./configurations/passport_config");
app.use(passport.initialize());

const authRoutes = require("./routes/authRoute");
const postRoutes = require("./routes/postRoutes")
const adminRoutes = require("./routes/adminRoutes")
const followRoutes = require("./routes/followRoutes")
const profileRoutes = require("./routes/profileRoutes")
const { default: mongoose } = require("mongoose");

// config
const PORT = process.env.PORT || 3000;
const FRONTEND = process.env.FRONTEND_ORIGIN;

// Allow React frontend
app.use(
  cors({
    origin: FRONTEND,
    credentials: true,
  })
);
 app.use((req, res, next) => {
    console.log("========== COOKIE DEBUG ==========");
    console.log("Request URL:", req.originalUrl);
    console.log("Cookie header:", req.headers.cookie);
    console.log("Parsed cookies:", req.cookies);
    console.log("==================================");
    next();
});
app.use("/", authRoutes);
app.use("/", postRoutes);
app.use("/", adminRoutes);
app.use("/", followRoutes);
app.use("/", profileRoutes);


// -------------------------------------------------------------------------------------------------

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

