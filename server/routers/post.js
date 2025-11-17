import express from "express";
import { getAllPosts, getPostById, createPost, updatePost, deletePost } from "../controllers/postController.js";
import upload from '../utils/uploader.js';

const router = express.Router();

router.get("/", getAllPosts);
router.get("/:id", getPostById);
router.post("/", upload.single("img"), createPost)
router.put("/:id", upload.single("img"), updatePost)
router.delete("/:id", deletePost)

export default router