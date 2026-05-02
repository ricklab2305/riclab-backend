import { BlogPost } from "../models/BlogPost.js";

export const getPosts = async (req, res) => {
  const query = req.user?.role === "admin" ? {} : { published: true };
  const posts = await BlogPost.find(query).sort({ createdAt: -1 });
  res.json(posts);
};

export const getPostBySlug = async (req, res) => {
  const query = req.user?.role === "admin"
    ? { slug: req.params.slug }
    : { slug: req.params.slug, published: true };
  const post = await BlogPost.findOne(query);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.json(post);
};

export const createPost = async (req, res) => {
  const post = await BlogPost.create(req.body);
  res.status(201).json(post);
};

export const updatePost = async (req, res) => {
  const post = await BlogPost.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(post);
};

export const deletePost = async (req, res) => {
  await BlogPost.findByIdAndDelete(req.params.id);
  res.json({ message: "Post deleted" });
};
