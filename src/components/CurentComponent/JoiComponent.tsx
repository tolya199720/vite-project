import {useForm} from "react-hook-form";
import {joiResolver} from "@hookform/resolvers/joi";
import {userValid} from "../../Joi_Validators/valid.tsx";

interface FormProps {
    name:string,
    password: string,
    age:number
}

export const JoiComponent = () => {
    const {handleSubmit,register,formState: {errors, isValid },} =
                    //      mode:" "- визначає коли буде валідуватись форма
                    //      resolver:joiResolver - передається  Joi функція з валідацією інпутів
        useForm<FormProps>({mode: "all",resolver:joiResolver(userValid)});

    const submitkCustom =(formDataProps:FormProps)=>{
        console.log(formDataProps);
    }
    return(
        <>
            <form onSubmit={handleSubmit(submitkCustom)}>
                <label >
                <input type="text" {...register("name")}/>
                    {errors.name && <div> {errors.name.message}</div>}// не працює з Joi
                </label>

                <label >
                <input type="text" {...register("password")}/>
                    {/*{errors.name && <div> {errors.name.message}</div>}*/} не працює з Joi*/
                </label>

                <input type="number" {...register("age")}/>
                <button disabled={!isValid}>send</button>
            </form>
        </>
    )
}