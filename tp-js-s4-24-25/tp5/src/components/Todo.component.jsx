/**
 * Todo component: displays the list of todo tasks
 * Receives tasks (the current list of tasks) and taskDone (a function to move tasks to the done list) as props
 * Uses a filter state to filter tasks by their description
 * Calculates the number of tasks and the total duration of all tasks
 * Update the priority of the tasks.
 * Returns an input to filter tasks by description and the list of filteredTasks
 */

import '../assets/style/tasklist.css';
import Task from './Task.component.jsx';
import { useState } from 'react';

const Todo = ({tasks, taskDone}) => {

    const [filter, setFilter] = useState("");

    const somme =tasks.reduce((acc,task) => acc+task.duration,0);

    const updateFilter = (filter) => {
        setFilter(filter.target.value);
    }

    const updatePriority = (id, newPriority) => {
        setTodo(tasks.map(task => 
            task.id === id ? { ...task, priority: newPriority } : task
        ));
    }

    const filteredTasks = tasks.filter(task =>
        task.description.toLowerCase().startsWith(filter.toLowerCase())
    );

    return (
        <div className="tasklist">
            <h2>Tâches en cours</h2>
            <input 
                type="text" 
                placeholder="filtre"
                value={filter}
                onChange={updateFilter}
            />
            <p>Il y a {tasks.length} tâches en cours. Pour une durée de {somme} mn</p>
            {filteredTasks.map(task => 
                <Task
                    key={task.id}
                    description= {task.description}
                    duration={task.duration}
                    id={task.id}
                    priority={task.priority}
                    taskPriorityChange={updatePriority}
                    taskDone={taskDone}
                />)}
        </div>
    );
  }
  export default Todo;
