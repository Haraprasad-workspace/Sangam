const Post = require("../models/postSchema");
const Like = require("../models/likeSchema.js");
const Notification = require("../models/notificationSchema.js");

const deletePostByPostId = async (req, res) => {
  try {
    const { postid } = req.params;
    let post = await Post.findOne({ _id: postid });
    if (!post) {
      return res.status(404).json({ success: false });
    }
    if (post.author._id.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ success: false, message: "Not authorized" });
    }

    await Post.deleteOne({ _id: postid });
    await Like.deleteMany({ post: postid });
    await Notification.deleteMany({ post: postid });

    return res.status(200).json({ success: true, message: "post deletd" });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ success: false, message: "internal server error " });
  }
}

module.exports = {deletePostByPostId}