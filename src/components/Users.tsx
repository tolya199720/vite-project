import { useForm,  } from "react-hook-form";
import type {SubmitHandler} from "react-hook-form"
import {joiResolver} from "@hookform/resolvers/joi";
import type {FormData} from "../type-interface/IUser.tsx"
import {PostUser} from "../servises/servisAPI.tsx";
import {joi} from "../resolver/joi-resolver.tsx";



export const Users = () => {
    const { register, handleSubmit,formState:{errors,isValid} } = useForm<FormData>({mode:"all",resolver:joiResolver(joi)});

    const Submit: SubmitHandler<FormData> = (data) => {
        PostUser(data);
    };

    return (
        <form onSubmit={handleSubmit(Submit) } className="flex w-full  flex-col gap-4 col-span-2">
            <div>
                <input className="w-full rounded-md border-2 border-gray-300 px-3 py-2 outline-none focus:border-blue-500" type="text" {...register("username")} />
                {errors.username?.message}
            </div>
            <div>
            <input className="w-full rounded-md border-2 border-gray-300 px-3 py-2 outline-none focus:border-blue-500" type="text" {...register("password")} />
                {errors.username?.message}
            </div>
            <button className="rounded-lg bg-green-600 px-5 py-2 text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                    type="submit" disabled={!isValid}>Submit</button>
        </form>
    );
};