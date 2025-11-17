import dbPool from "../config/db.js";

const getAll = async (category) => {
    try {
        const query = category
            ? "select * from posts where category = ?" :
            "select * from posts "
        const [rows] = await dbPool.query(query, [category])
        return rows
    } catch (error) {
        throw error
    }
}

const getOne = async (id) => {
    try {
        const query = `select posts.id,title, description, img, date,category, users.username, users.avatar
                        from posts
                         inner join users
                        on posts.userid=users.id
                        where posts.id=?`
        const [row] = await dbPool.query(query, [id])
        return row
    } catch (error) {
        throw error
    }
}

const removePostById = async (id) => {
    try {
        const query = "delete from posts where id = ?"
        const [row] = await dbPool.query(query, [id])
        return row
    } catch (error) {
        throw error
    }
}

const createNewPost = async (inputs, file) => {
    try {
        const { title, description, userid, category } = inputs
        const query = "insert into posts (title,description,img,userid,category) values(?,?,?,?,?)"
        const [row] = await dbPool.query(query, [title, description, file.filename, userid, category])
        return row
    } catch (error) {
        throw error
    }
}

const editAPost = async (inputs, file, postId) => {
    try {

        const { title, description, category } = inputs      
        let query;
        let params;

        if (file) {
            query = `
                UPDATE posts
                SET title = ?, description = ?, img = ?, category = ?
                WHERE id = ?
            `;
            params = [title, description, file.filename, category, postId];
        } else {
            query = `
                UPDATE posts
                SET title = ?, description = ?, category = ?
                WHERE id = ?
            `;
            params = [title, description, category, postId];
        }

        const [row] = await dbPool.query(query, params);
        return row
    } catch (error) {
        throw error
    }
}

export { getAll, getOne, removePostById, createNewPost, editAPost }