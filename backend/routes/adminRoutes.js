const express = require("express");
const router = express.Router();
const {verifyJWT} = require("../middleware/authMiddleware");
const {deletePostByPostId} = require("../controllers/adminController")
const {isadmin} = require("../middleware/authMiddleware")

router.delete("/deleteuser/:userid", verifyJWT, isadmin , deletePostByPostId)

module.exports = router;