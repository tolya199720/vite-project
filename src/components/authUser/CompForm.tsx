import {PostUsersAuth} from "../../api/axios.tsx";
import {useForm} from "react-hook-form";
import type {IUsersAuth} from "../Interface/AuthInterface.tsx";
import {joiResolver} from "@hookform/resolvers/joi";
import {JoiResolvers} from "../../joi/joi-resolver.tsx";
import {Outlet, useNavigate} from "react-router";

export const CompForm = () => {
    const nave = useNavigate()
    const {handleSubmit, register, formState: {errors, isValid}} = useForm<IUsersAuth>({
        mode: "all",
        resolver: joiResolver(JoiResolvers)
    })

    const HandleSub =async (data: IUsersAuth) => {
          await PostUsersAuth(data)
        nave("userAuth");
    }

    return (
    <>
        <form onSubmit={handleSubmit(HandleSub)}>
            <div>
                <input type={"text"} {...register("username")}/>
                <p>{errors.username?.message}</p>
            </div>

            <div>
                <input type={"text"} {...register("password")}/>
                <p>{errors.password?.message}</p>
            </div>
            <button disabled={!isValid}> Relax, Shadow, relax!</button>
        </form>
        <Outlet/>

    </>
    );
};