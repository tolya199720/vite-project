import {coursesArray} from "../date/arrays.ts"
import {CourseComponent} from "./CourseComponent.tsx";


 const CoursesComponent =()=>{
     return  (
        coursesArray.map((course,index:number)=>(<CourseComponent props={course} key={index}>
            {course.modules.join(', ')}
        </CourseComponent>))
    )
}

export default CoursesComponent;