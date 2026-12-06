const Post = require("../models/postSchema");
const Like = require("../models/likeSchema.js");
const Notification = require("../models/notificationSchema.js");


const writeThought = async (req, res) => {
  if (!req.user) {
    return res.status(401).json({ message: "Not authenticated" });
  } else {
    //destucture the thought from the req.body
    let { thought , emotion  , confidence } = req.body;
    //thought not found or , thought submittted as it is then send a error
    if (!thought || thought.trim() === "") {
      return res
        .status(400)
        .json({ message: "thought is not in proper format " });
    }

    try {
      //create a new thought , based on the author id , which the req.id and the content provided
      let newthought = await Post.create({
        author: req.user.id,
        content: thought,
        emotion:emotion ,
        confidence:confidence

      });
      return res.status(200).json({ success: true, message: "successful" });
    } catch (err) {
      console.log(err);
      return res.status(500).json("thought could not be posted ");
    }
  }
}
const likeStatusByPostId = async (req, res) => {
  //destructuring  the params
  let { postid } = req.params;

  try {
    //trying to find the post from the id given

    let post = await Post.findOne({ _id: postid });
    if (!post) {
      //if post not found then return with an error
      return res
        .status(404)
        .json({ success: false, message: "post didnt found " });
    }
    //saving the author of the post in a variable
    let authorid = post.author;

    //counting the no of like from no of documents in the like collection
    let likecount = await Like.countDocuments({ post: postid });

    //logic to check weather the logged in user currently likes the post or not

    let postlikedbyuser = await Like.findOne({
      user: req.user.id,
      post: postid,
    });

    let likedbyuser = postlikedbyuser ? true : false;

    // sending alll the details in json format

    return res.status(200).json({ success: true, likecount, likedbyuser });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: "internal server error " });
  }
}
const getNotifications = async (req, res) => {
  if (!req.user.id) {
    return res.status(404).json({ success: false, message: "user not found" });
  }
  try {
    let notifications = await Notification.find({ receipt: req.user.id })
      .populate("sender")
      .sort({ createdAt: -1 });
    return res
      .status(200)
      .json({ success: true, message: "notification fetched ", notifications });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: "internal server error" });
  }
}
const getThoughtByPostId = async (req, res) => {
  let { postid } = req.params;

  try {
    let post = await Post.findOne({ _id: postid });
    if (!post) {
      return res
        .status(404)
        .json({ success: false, message: "could not find the post" });
    }

    let thought = post.content;

    return res.status(200).json({ success: true, thought });
  } catch (err) {
    console.log(err);
    return res.json({ success: false, message: "internal server error" });
  }
}
const getLikesByPostId = async (req, res) => {
  let { postid } = req.params;

  try {
    let post = await Post.findOne({ _id: postid });
    if (!post) {
      return res
        .status(404)
        .json({ success: false, message: "Post not found" });
    }
    let likes = await Like.find({ post: postid });
    if (likes.length == 0) {
      return res
        .status(200)
        .json({ success: true, message: "No likes in this post", likes });
    }

    return res
      .status(200)
      .json({ success: true, message: "profiles found", likes });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: "internal server error" });
  }
}
const likeThoughtByPostId = async (req, res) => {
  if (!req.user) {
    return res.status(400).json({ message: "user not authenticated" });
  }
  try {
    let { postid } = req.params;

    //checking weather such post exist or not
    let post = await Post.findById({ _id: postid });
    if (!post) {
      return res
        .status(401)
        .json({ message: "no such post found , some error encountered - " });
    }

    //checking wwather , a like document exist with a particular userid and postid , as it should have one to many r
    let like = await Like.findOne({
      user: req.user.id,
      post: postid,
    });

    //if the document exist , then delete it , set the slike to false

    if (like) {
      let deletelike = await Like.deleteOne({
        user: req.user.id,
        post: postid,
      });

      let deletenotification = await Notification.deleteOne({
        receipt: post.author,
        sender: req.user.id,
        type: "like",
      });

      return res.status(200).json({ islike: false, message: "like removed" });

      //if not , then create a document , and set the islike to true
    } else {
      let createlike = await Like.create({
        user: req.user.id,
        post: postid,
      });

      let createnotification = await Notification.create({
        receipt: post.author,
        sender: req.user.id,
        post: postid,
        type: "like",
      });

      return res.status(200).json({ islike: true, message: "liked post" });
    }

    //now creating mechanism to trigger a notification on this like thing
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "could not like , server error " });
  }
}

module.exports = {
    writeThought ,
    likeStatusByPostId ,
    getNotifications ,
    getThoughtByPostId ,
    getLikesByPostId ,
    likeThoughtByPostId
}