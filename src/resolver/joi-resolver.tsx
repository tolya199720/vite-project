import * as Joi from "joi";

export const joi= Joi.object({
    username: Joi.string().required().min(1).max(15).messages(
        {"string.min":"too min",
            "string.max":"too max"
        }
    ),
    password: Joi.string().required().messages({
        "string.min":"too min",
        "string.max":"too max"
    })
})