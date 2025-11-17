import Joi from "joi";

const registerSchema = Joi.object({
    username: Joi.string().min(3).max(30).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required(),
});


const loginSchema = Joi.object({
    identifier: Joi.alternatives().try(
        Joi.string().email(),
        Joi.string().alphanum().min(3).max(30)
    ).required(),
    password: Joi.string().min(8).required()
});


export { registerSchema, loginSchema };
