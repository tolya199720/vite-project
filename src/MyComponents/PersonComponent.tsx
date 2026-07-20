import type  {FC} from "react";
import type  {IPerson} from "./IPerson.ts"

type Person = {
    props:IPerson;
}


const PersonComponent:FC<Person> = ({props})=> {
    return <div>
        {props.id}:{props.name}-{props.live}
    </div>
}

export default PersonComponent;