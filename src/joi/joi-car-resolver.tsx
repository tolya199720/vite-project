import * as Joi from "joi";

export const JoiRes = Joi.object({
    year:Joi.number().required().min(1990).max(2024).messages({
        "number.min":"min", "number.max":"max"
    }),
    price:Joi.number().required().min(0).max(1000000).messages({
        "number.min":"min", "number.max":"max"
    }),
    brand:Joi.string().required().max(20).min(1).pattern(new RegExp('^[a-zA-Zа-яА-яёЁіІїЇєЄҐґ]{1,20}$')).messages({
        "string.pattern.base":"error",
        "string.min":"min", "string.max":"max"
    }),
})