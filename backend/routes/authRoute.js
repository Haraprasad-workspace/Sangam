const express = require("express");
const router = express.Router();
const { passport} = require("../configurations/passport_config");
const {manualLogin , register , checkuser , googleCallback , logout , getUsers} = require("../controllers/authController");
const {verifyJWT} = require("../middleware/authMiddleware")

router.post("/login",
  passport.authenticate("local", { session: false }),
  manualLogin
)
router.post("/register" , 
    register
)
router.get("/checkUser" , verifyJWT , checkuser);

router.get("/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
)
router.get("/auth/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: "/" }), 
  googleCallback
)
router.get("/getusers", verifyJWT, getUsers)
router.post("/logout" , logout)

module.exports = router;