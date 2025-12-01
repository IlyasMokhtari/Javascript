/**
 * PriorityLevel component: represents a single priority level in the priority scale
 * Receives isOn (says if the level is active), level (priority level), and priorityChangeLevel (function to update priority) as props
 * Returns a clickable div that changes style based on whether the level is active
 * Calls priorityChangeLevel with the level when clicked to update the task's priority
 */



import '../assets/style/priorityScale.css';

const PriorityLevel = ({ isOn, level,priorityChangeLevel}) => {

    const ChangePriority = () => {
        priorityChangeLevel(level);
    }

    return (
        <div className={`level ${isOn ? "on" : "off"}`} onClick={ChangePriority}></div>
    )

}

export default PriorityLevel;