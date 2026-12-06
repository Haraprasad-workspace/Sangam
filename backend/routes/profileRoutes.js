const express = require("express");
const router = express.Router();
const {verifyJWT} = require("../middleware/authMiddleware")

const {getProfileById ,
    getProfileFeedById ,
    getProfileLoggedIn ,
    loadFeedLoggedIn ,
    updateProfile , getUsers} = require("../controllers/profileController")

router.get(
    "/profile/:id", verifyJWT , getProfileById
)
router.get("/profilefeed/:profileid", verifyJWT ,
    getProfileFeedById
)
router.get(
    "/loadfeed", verifyJWT
    ,
    loadFeedLoggedIn
)
router.get(
    "/getProfile", verifyJWT ,
    getProfileLoggedIn
)
router.get("/updateprofile", verifyJWT, updateProfile)
router.get("/getusers", verifyJWT,getUsers)

module.exports = router;