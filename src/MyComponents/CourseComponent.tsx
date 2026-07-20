import type {FC} from "react"
import type {ICourse} from "./ICourses.ts";
import type {ReactNode} from "react"

interface IProps {
    props: ICourse,
    children: ReactNode;
}

export const CourseComponent:FC<IProps> = ({props,children}) => {
    return (
        <div>
            <div>
                {props.title}, {props.monthDuration}, {props.hourDuration}
            </div>
            <div>
                {children}
            </div>
        </div>
    )
}