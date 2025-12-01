/**
 * AddTask component: allows the user to add a new task to the todo list
 * Receives tasks (the current list of tasks) and setTodo (a function to update the todo list) as props
 * Uses useRef to access input values for task description and duration
 * The add function creates a new task object and updates the todo list
 * Returns two inputs and a button
 */

import '../assets/style/addtask.css';

import {useRef} from "react";


const AddTask = ({tasks, setTodo}) => {

    const refDescription= useRef();
    const refDuration= useRef();

    const add=()=>{
        let newTask= {
            id: tasks.length + 1,
            description: refDescription.current.value,
            duration: Number(refDuration.current.value),
        };
        setTodo([...tasks,newTask]);
    }
    
    


    
    return (
        <div className='addTask'>
            <input 
                ref={refDescription}
                type="text" 
                placeholder="description"
            />
            <input
                ref={refDuration}
                type="number"
                defaultValue="10"
            />
            mn
            <button onClick={add}>
                add
            </button>
        </div>

    );
  }
  export default AddTask;
