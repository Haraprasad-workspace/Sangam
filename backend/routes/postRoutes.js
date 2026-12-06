const express = require("express");
const router = express.Router();
const {verifyJWT} = require("../middleware/authMiddleware");

const {
    writeThought ,
    likeStatusByPostId ,
    getNotifications ,
    getThoughtByPostId ,
    getLikesByPostId ,
    likeThoughtByPostId ,
} = require("../controllers/postController")

router.post("/likeThought/:postid", verifyJWT , likeThoughtByPostId)
router.post("/writeThought", verifyJWT , writeThought)
router.get("/likestatus/:postid", verifyJWT , likeStatusByPostId)
router.get("/getnotifications", verifyJWT , getNotifications)
router.get("/getThought/:postid", verifyJWT,getThoughtByPostId)
router.get("/getlikes/:postid", verifyJWT,getLikesByPostId)

module.exports = router;