
const User = require("../models/userSchema");
const Follow = require("../models/followSchema.js");
const Notification = require("../models/notificationSchema.js");


const followByAuthorId = async (req, res) => {
  //check if the user is authenticated or not
  if (!req.user) {
    return res.status(400).json({ message: "user not authenticated" });
  }
  //if user is authenticated then come to this block of code
  try {
    //destructure the authorid from url params
    let { authorid } = req.params;

    //check first weather , the following id exist or not

    let author = await User.findOne({ _id: authorid });

    //if author do not exist , the return

    if (!author) {
      return res
        .status(400)
        .json({ message: "the receipt not found in the database" });
    }
    //then check weather the user already follows or not
    let checkfollow = await Follow.findOne({
      follower: req.user.id,
      following: authorid,
    });

    if (req.user.id.toString() === authorid.toString()) {
      return res
        .status(200)
        .json({
          success: true,
          isfollow: -1,
          message: "You cannot follow yourself",
        });
    }

    //if the user already follows , then remove the follow document
    if (checkfollow) {
      try {
        let deletefollow = await Follow.deleteOne({
          follower: req.user.id,
          following: authorid,
        });
        //delete the notification of follow , which have been placed in collection - Notification
        let unfollownoti = await Notification.deleteOne({
          receipt: authorid,
          sender: req.user.id,
          type: "follow",
        });

        return res
          .status(200)
          .json({ success: true, isfollow: 0, message: "Unfollowed " });
      } catch (err) {
        console.log(err);
        return res
          .status(500)
          .json({ success: false, message: "some error encountered" });
      }
    }

    //if the follow do not exist then create a follow document

    let newfollow = await Follow.create({
      follower: req.user.id,
      following: authorid,
    });

    let follownoti = await Notification.create({
      receipt: authorid,
      sender: req.user.id,
      type: "follow",
    });

    return res
      .status(200)
      .json({ success: true, isfollow: 1, message: "followed " });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "internal server error" });
  }
}

const checkFollowByAuthorId = async (req, res) => {
  //check if the user is authenticated or not
  if (!req.user) {
    return res.status(400).json({ message: "user not authenticated" });
  }
  //if user is authenticated then come to this block of code
  try {
    //destructure the authorid from url params
    let { authorid } = req.params;

    //check first weather , the following id exist or not

    let author = await User.findOne({ _id: authorid });

    //if author do not exist , the return

    if (!author) {
      return res
        .status(400)
        .json({ message: "the receipt not found in the database" });
    }

    //then check weather the user already follows or not
    if (req.user.id.toString() == author._id.toString()) {
      return res
        .status(200)
        .json({
          success: true,
          message: "cannot follow yourself",
          isfollow: -1,
          authorname: author.name,
        });
    }
    let isfollow = await Follow.findOne({
      follower: req.user.id,
      following: authorid,
    });

    if (!isfollow) {
      return res
        .status(200)
        .json({ success: true, isfollow: 0, authorname: author.name });
    } else {
      return res
        .status(200)
        .json({ success: true, isfollow: 1, authorname: author.name });
    }
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "internal server error" });
  }
}

const getfollowersByProfileId = async (req, res) => {
  let { profileid } = req.params;

  try {
    let user = await User.findOne({ _id: profileid });
    if (!user) {
      return res.status(404).json({ success: false });
    }

    let profiles = await Follow.find({ following: profileid });
    if (profiles.length == 0) {
      return res
        .status(200)
        .json({
          success: true,
          profiles,
          message: "no followers of the given id",
        });
    }

    return res
      .status(200)
      .json({
        success: true,
        profiles,
        message: " followers of the given id ",
      });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: "internal server Error " });
  }
}

const getfollowingsByProfileId = async (req, res) => {
  let { profileid } = req.params;

  try {
    let user = await User.findOne({ _id: profileid });
    if (!user) {
      return res.status(404).json({ success: false });
    }

    let profiles = await Follow.find({ follower: profileid });
    if (profiles.length == 0) {
      return res
        .status(200)
        .json({
          success: true,
          profiles,
          message: "no followings of the given id",
        });
    }

    return res
      .status(200)
      .json({
        success: true,
        profiles,
        message: " followings of the given id ",
      });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: "internal server Error " });
  }
}

const countfollowersByProfileId = async (req, res) => {
  try {
    let { profileid } = req.params;
    let user = await User.findOne({ _id: profileid });
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "profile not found" });
    }

    let followers = await Follow.countDocuments({ following: profileid });
    let following = await Follow.countDocuments({ follower: profileid });

    return res.status(200).json({
      success: true,
      followers,
      following,
      message: "count is provided",
    });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error " });
  }
} 

module.exports ={
    followByAuthorId ,
    checkFollowByAuthorId ,
    getfollowersByProfileId ,
    getfollowingsByProfileId ,
    countfollowersByProfileId
}