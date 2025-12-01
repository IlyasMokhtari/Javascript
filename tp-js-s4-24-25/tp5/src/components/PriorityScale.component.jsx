/**
 * PriorityScale component: displays a scale of priority level for a task
 * Receives the current priority level and a setPriority function as props
 * Returns a series of PriorityLevel components representing the priorityScale
 */


import React from "react";
import PriorityLevel from "./PriorityLevel.component.jsx";
import '../assets/style/priorityLevel.css';

const PriorityScale = ({ priority, setPriority }) => {
    
    const priorities = [...Array(6)].map((_,index) => (
        <PriorityLevel
            key={index}
            level={index+1}
            isOn={priority >= index + 1}
            priorityChangeLevel={setPriority}
        />
    ));

    return (
        <div className="scale">
            {priorities}
            ({priority})
        </div>
    )

}

export default PriorityScale;
