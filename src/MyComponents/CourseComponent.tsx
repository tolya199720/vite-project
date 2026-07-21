import type {FC} from "react"
import type {ICourse} from "./ICourses.ts";
import type {ReactNode} from "react"

interface IProps {
    props: ICourse,
    children: ReactNode;
}

export const CourseComponent:FC<IProps> = ({props,children}) => {
    return (

        <div  className="bg-red-500 text-white p-4" >
            <div className="border-b border-amber-200 pb-2 text-center text-lg font-bold" >
                {props.title}, {props.monthDuration}, {props.hourDuration}
            </div>
            <div className="mt-4 rounded-md bg-amber-600 p-3" >
                {children}
            </div>
        </div>
    )
}