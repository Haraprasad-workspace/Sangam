const express = require("express");
const router = express.Router();
const {verifyJWT} = require("../middleware/authMiddleware");

const {followByAuthorId ,
    checkFollowByAuthorId ,
    getfollowersByProfileId ,
    getfollowingsByProfileId ,
    countfollowersByProfileId} = require("../controllers/followController")


router.post("/follow/:authorid", verifyJWT , followByAuthorId)
router.get("/checkfollow/:authorid", verifyJWT , checkFollowByAuthorId)
router.get("/countfollowers/:profileid", verifyJWT , countfollowersByProfileId)
router.get("/getfollowings/:profileid", verifyJWT , getfollowingsByProfileId)
router.get("/getfollowers/:profileid", verifyJWT , getfollowersByProfileId)

module.exports = router;