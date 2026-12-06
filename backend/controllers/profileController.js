const User = require("../models/userSchema");
const Post = require("../models/postSchema");


const getProfileById = async (req, res) => {
  try {
    //first find a profile with the id from params

    let profile = await User.findById(req.params.id);

    //if profile not found , then , return 404 error

    if (!profile) return res.status(404).send("No profile found");

    //if a profile is found then return the profile

    return res.status(200).json(profile);
  } catch (error) {
    console.log(error);
    res.status(500).send("Server error");
  }
}

const getProfileFeedById = async (req, res) => {
  try {
    let { profileid } = req.params;

    //find the posts from the profile order , and sort in order in desc order of time

    let posts = await Post.find({
      author: profileid,
    }).sort({ createdAt: -1 });

    //if posts found then return all the posts

    return res.json({
      success: true,
      posts,
      message: "profile fetched successfully",
    });
  } catch (err) {
    console.log(err);
    return res.status(501).json({ message: "internal server error" });
  }
}

const loadFeedLoggedIn = async (req, res) => {
  if (!req.user) {
    return res.status(400).json({ message: "user not authenticated" });
  }

  try {
    //take all the post and populate them on the author, and sort them based on time (recent one first)
    let feeds = await Post.find().populate("author").sort({ createdAt: -1 });

    return res.status(200).json(feeds);
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "server error encountered" });
  }
}

const getProfileLoggedIn = async (req, res) => {
  try {
    let user = await User.findOne({ _id: req.user.id });
    if (!user) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    return res.status(200).json(user);
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: "internal server Error" });
  }
}
const updateProfile = async (req, res) => {
  try {
    let { username, avatar } = req.body;
    if (!username || !avatar) {
      return res
        .status(400)
        .json({ success: false, message: "username and avatar are required" });
    }

    let updateduser = await User.updateOne(
      { _id: req.user.id },
      { $set: { username: username, avatarurl: avatar } }
    );

    if (!updateduser) {
      return res
        .status(400)
        .json({ success: false, message: "could not update user's profile" });
    }

    return res
      .status(200)
      .json({ success: true, message: "updated user's profile" });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ message: "internal server error", success: false });
  }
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

module.exports = {
    getProfileById ,
    getProfileFeedById ,
    getProfileLoggedIn ,
    loadFeedLoggedIn ,
    updateProfile ,
    getUsers
}
