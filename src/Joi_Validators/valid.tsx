import * as Joi from "joi";

// те як працює joi валідація. описує інтерфейс\тип
export const userValid = Joi.object({
    //required() - обовязковий для заповнення
    // messeges ({}) приймає обєк для
    name:Joi.string().pattern(/w{3,}/).required().messages({
        "string.pattern.base":" massage"//перший аргумент-не відповідність валідації. другий повідомлення
    }),
    password: Joi.string().pattern(/w{3,}/).min(4).max(5).required().messages({
        "string.min":"massage",//перший аргумент до чого відноситься помилка. другий повідомлення
        "string.max":"massage",//перший аргумент до чого відноситься помилка. другий повідомлення

    }),
    age:Joi.number().max(18).required(),
})