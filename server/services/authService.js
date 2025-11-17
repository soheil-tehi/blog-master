import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import 'dotenv/config';
import { addNewUser, findUser, findUserById } from '../models/userModel.js';

const addUser = async (body) => {

    try {
        const { username, email, password } = body
        const isExist = await findUser(username, email);

        if (isExist && Object.keys(isExist).length > 0) {
            throw new Error("User already exist");
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const result = await addNewUser(username, email, hashedPassword);
        return result
    } catch (error) {
        throw error;
    }
}

const loginUser = async (body) => {
    try {
        const { identifier, password } = body;
        const user = await findUser(identifier);

        if (!user) {
            throw new Error("email,username or password not valid")
        }

        const isValidPassword = await bcrypt.compare(password, user.password);

        if (!isValidPassword) {
            throw new Error("email,username or password not valid")
        }
        // todo seperate create token 
        const accessToken = jwt.sign({ userid: user.id }, process.env.ACCESSS_TOKEN_SECRETKEY, { expiresIn: "15s" });

        const refreshToken = jwt.sign({ userid: user.id }, process.env.REFRESH_TOKEN_SECRETKEY, { expiresIn: "7d" });

        const { password: pass, ...userWithoutPassword } = user;

        return {
            user: userWithoutPassword,
            accessToken,
            refreshToken
        }

    } catch (error) {
        throw (error)
    }
}


const getMe = async (re) => {
    try {
        const user = await findUserById(re.tokenData.userid);
        if (!user) {
            throw new Error("User not found");
        }
        return user
    } catch (error) {
        throw (error)
    }
}



export {
    addUser,
    loginUser,
    getMe
}