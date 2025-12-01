/**
 * Done component: displays the list of completed tasks
 * Receives a list of completed tasks doneTasks as props
 * Returns all the donetasks
 */

import '../assets/style/tasklist.css';
import DoneTask from './DoneTask.component.jsx';


const Done = ({doneTasks}) => {

    return (
        <div className='tasklist'>
            <h3>Tâches terminées</h3>
            {doneTasks.map(doneTask => 
            <DoneTask
                key={doneTask.id}
                description= {doneTask.description}
                duration={doneTask.duration}
                id={doneTask.id}
            />)}
        </div>
        
    );
  }
  export default Done;
