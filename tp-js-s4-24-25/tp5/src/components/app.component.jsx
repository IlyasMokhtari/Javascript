/**
 * App component: main component of the application
 * Initializes todo and done task lists using useState
 * Loads initial task data using useEffect and assigns a default priority
 * The taskDone function moves a task from the todo list to the done list
 * Returns three subcomponents: AddTask, Todo and Done
 */

import '../assets/style/taskApp.css';
import AddTask from './AddTask.component.jsx';
import Todo from './Todo.component.jsx';
import Done from './Done.component.jsx';
import tasksData from "../data/tasksData.js"; 
import {useState,useEffect} from 'react';

const App = () => {

  const [todo,setTodo] = useState([]);
  const [done,setDone] = useState([]);

  const taskDone = (id, description, duration) => {
    done.push({
        description: description,
        duration: duration,
        id: id
    })
    setTodo(todo.filter(task => task.id !== id));
  }

    
  useEffect( () => {
        const newTaskData = tasksData.map(t => {return { ...t, priority:1}});
        setTodo(newTaskData);
  }, [])

  return (
    <div className="taskApp">
      <AddTask tasks={todo} setTodo={setTodo}/>
      <Todo
        tasks={todo} taskDone={taskDone}
      />
      <Done doneTasks={done}/>
    </div>
  );
}
export default App;