/**
 * Task component: represents a task
 * Receives id (unique identity for the task), description (task description), duration (time duration of the task in minutes),
 * taskDone (function to move the task to the done list), priority (initial priority level), and updatePriority (function to update the priority) as props
 * Uses a state priorityLevel to track and update the task's priority
 * ChangePriority calls updatePriority to notify the parent component when the priority changes
 * addDoneTask calls taskDone to move the task to the done list when task is completed
 * Returns the task description, duration, priority scale, and a done button
 */


import '../assets/style/task.css';
import '../assets/style/doneButton.css';
import PriorityScale from "./PriorityScale.component.jsx";
import { useState } from 'react';


const Task = ({id, description, duration, taskDone,priority, updatePriority }) => {

    const [ priorityLevel, setPriorityLevel ] = useState(priority);

    const addDoneTask = () => {
        taskDone(id, description, duration);
    }


    const changePriority = (newPriority) => {
        setPriorityLevel(newPriority);
        updatePriority(id, newPriority);
    }

    return (
        <div className="task">
            <div className='Description'>{description} {"("+duration+ " mn)"}</div>
            <div className='scale'>
            <PriorityScale priority={priorityLevel} setPriority={changePriority}></PriorityScale>
            </div>
            <div className='doneButton' onClick={addDoneTask}>✔</div>
        </div>
    );
  }
  export default Task;