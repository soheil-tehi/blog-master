
import { getPosts, getPost, removePost, addPost, modifyPost } from "../services/postService.js";


const getAllPosts = async (req, res) => {
    try {
        const category = req.query.cat;
        const posts = await getPosts(category)
        res.status(200).json(posts);
    } catch (error) {
        res.status(400).json({ message: error.message });

    }
}

const getPostById = async (req, res) => {
    try {
        const { id } = req.params
        const post = await getPost(id)
        res.status(200).json(post);
    } catch (error) {
        res.status(400).json({ message: error.message });

    }
}

const createPost = async (req, res) => {
    try {
        const result = await addPost(req.body, req.file)
        res.status(201).json(result);
    } catch (error) {
        res.status(400).json({ message: error.message });

    }
}
const updatePost = async (req, res) => {
    try {
        // todo we have to upload an image to update a post
        const result = await modifyPost(req.body, req.file, req.params.id);
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}
const deletePost = async (req, res) => {
    try {
        const { id } = req.params
        await removePost(id)
        res.status(200).json({ message: "Post deleted successfully" });
    } catch (error) {
        res.status(400).json({ message: error.message });

    }
}

export { getAllPosts, getPostById, createPost, updatePost, deletePost }