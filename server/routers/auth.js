import express from 'express';
import { register, login, me, logout } from '../controllers/authController.js'
import validate from '../middlewares/validation.js';
import { loginSchema, registerSchema } from '../validations/registerValidation.js';
import validateToken from '../middlewares/validateToken.js';

const router = express.Router();


router.post("/register", validate(registerSchema), register);

router.post("/login", validate(loginSchema), login)

router.post("/me", validateToken, me)

router.post("/logout", logout)


export default router;