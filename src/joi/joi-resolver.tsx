import Joi from "joi"

export const JoiResolvers = Joi.object({
    username:Joi.string().required().min(1).messages({
        "string.min":"voy"
    }),
    password:Joi.string().required().min(1).messages({
        "string.min":"voy"
    })
})