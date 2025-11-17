import { getAll, getOne, removePostById, createNewPost,editAPost } from "../models/postModel.js";

const getPosts = async (category) => {
    try {
        const posts = await getAll(category)
        return posts
    } catch (error) {
        throw error
    }
}

const getPost = async (id) => {
    try {
        const posts = await getOne(id)
        return posts
    } catch (error) {
        throw error
    }
}

const removePost = async (id) => {
    try {
        const response = await removePostById(id)
        return response
    } catch (error) {
        throw error
    }
}
const addPost = async (inputs, file) => {
    try {
        const response = await createNewPost(inputs, file)
        return response
    } catch (error) {
        throw error
    }
}
const modifyPost = async (inputs, file,postId) => {
    try {
        const response = await editAPost(inputs, file,postId)
        return response
    } catch (error) {
        throw error
    }
}

export { getPosts, getPost, removePost, addPost,modifyPost }