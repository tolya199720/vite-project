import type {FC} from "react"
import type {Icharacters} from "./ICourses.ts";
import type {ReactNode} from "react"

interface IProps {
    props: Icharacters,
    children: ReactNode;
}

export const RickAndMortiComponent:FC<IProps> = ({props}: { props: Icharacters }) => {
    return (
        <div>
             <div>
            {props.name}, {props.status},{props.species}
             </div>
            <div>`
                {<img src= {props.image} alt=""/>},
            </div>

        </div>
    )
}