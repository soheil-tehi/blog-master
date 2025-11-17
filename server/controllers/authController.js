import { addUser, loginUser, getMe } from '../services/authService.js'

const register = async (req, res) => {
    try {
        const result = await addUser(req.body);
        res.status(201).json(result);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
}

const login = async (req, res) => {
    try {
        const { user, accessToken, refreshToken } = await loginUser(req.body);

        res.cookie("token", accessToken, { httpOnly: true })
        res.cookie("refresh-token", refreshToken, { httpOnly: true })
        res.status(200).json(user)

    } catch (error) {

        res.status(400).json({ message: error.message });
    }
}


const me = async (req, res) => {
    try {
        const user = await getMe(req)
        res.status(200).json(user)
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}


const logout = async (req, res) => {
    try {
        res.clearCookie("token");
        res.clearCookie("refresh-token");
        res.status(200).json({ message: "Logout successfully" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

export {
    register,
    login,
    me,
    logout
}