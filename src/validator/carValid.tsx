import * as Joi from "joi";

export const CarValid =Joi.object({
    brand:Joi.string().pattern(new RegExp("^[a-zA-Zа-яА-яёЁіІїЇєЄҐґ]{1,20}$"))
        .messages({"string.pattern.base":"error"}),
    price:Joi.number().required().min(0).max(1000000).messages(
        {"number.min":"min",
            "number.max":"max"}),
    year:Joi.number().required().min(1990).max(2024).messages({
        "number.min":"min",
        "number.max":"max"
    }),
})