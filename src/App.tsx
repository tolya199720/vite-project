import './App.css'
import {users} from "./date/arrayForLessonOne.ts";
import PersonComponent from "./MyComponents/PersonComponent.tsx";
import type {IPerson} from "./MyComponents/IPerson.ts";


function App() {

  {
    return (
        <>
          {users.map((person: IPerson, index: number) => (
              <PersonComponent
                  key={index}
                  props={person}
              />
          ))}
        </>
    );
  }
}

export default App
