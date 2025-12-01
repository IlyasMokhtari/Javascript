/**
 * DoneTask component: represents a completed task in the done list
 * Receives id, description and duration as props
 * Displays the task description and duration
 */

import '../assets/style/task.css';



const DoneTask = ({id, description, duration}) => {

    return (
        <div className="task done">
            {description} {"("+duration+"mn)"}
        </div>
    );
  }
  export default DoneTask;
