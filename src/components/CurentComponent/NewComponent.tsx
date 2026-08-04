import {useForm} from "react-hook-form";

interface FormProps {
    name:string,
    password: string,
    age:number
}

export const NewComponent = () => {
    const {handleSubmit,
        register,
        formState: { isValid },
    } = useForm<FormProps>();

    const submitkCustom =(formDataProps:FormProps)=>{
        console.log(formDataProps);
    }
    return(
        <>
            <form onSubmit={handleSubmit(submitkCustom)}>
                <input type="text" {...register("name",{
                    required:true,
                    maxLength:{value:3,message:"Username is required"}
                })}/>
                <input type="text" {...register("password",{
                    required:false,

                })}/>
                <input type="number" {...register("age")}/>
                <button disabled={!isValid}>send</button>
            </form>
        </>
    )
}