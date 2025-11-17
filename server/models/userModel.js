import dbPool from "../config/db.js";

const addNewUser = async (username, email, hashedPassword) => {
    try {
        const query = "insert into users (username,email,password) values(?,?,?)";
        const result = await dbPool.query(query, [username, email, hashedPassword]);
        return result;
    } catch (error) {
        return error
    }
}


const findUser = async (identifier, email = null) => {

    const params = email ? [identifier, email] : [identifier, identifier];

    try {
        const query = "select * from users where username = ? or email = ?";
        const [rows] = await dbPool.query(query, params);
        return rows[0];
    } catch (error) {
        return error;
    }
}


const findUserById = async (id) => {
    try {
        const query = "select username,email,avatar from users where id = ?";
        const [rows] = await dbPool.query(query, [id]);
        return rows[0];
    } catch (error) {
        return error;
    }
}


export { addNewUser, findUser, findUserById }