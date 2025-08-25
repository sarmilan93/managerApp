import { useState } from "react";
import { useTaskContext } from "../context/TaskContext"

export const TaskCard = ({ task }) => {
    const { dispatch } = useTaskContext();
    const [tag, setTag] = useState("");

    const handleStatusChange = (e) => {
        dispatch({ type: "UPDATE_STATUS", id: task.id, status: e.target.value });
    };

    const handleAddTag = (e) => {
        if (e.key === "Enter" && tag.trim()) {
            dispatch({ type: "ADD_TAG", id: task.id, tag });
            setTag("");
        }
    };

    const handleRemoveTag = (tag) => {
        dispatch({ type: "DELETE_TAG", id: task.id, tag });
    };

    return (
        <div style={{ borderTop: "1px solid gray", margin: "8px", padding: "40px", display: "flex", flexDirection: "column" }}>
            <h4>{task.name}</h4>
            <select value={task.status} onChange={handleStatusChange} disabled={task.status === "Completed"}>
                <option>Todo</option>
                <option>Ongoing</option>
                <option>Completed</option>
            </select>

            <input
                placeholder="Add Tag"
                value={tag}
                onChange={e => setTag(e.target.value)}
                onKeyDown={handleAddTag}
            />

            { task.tags.length > 0 && <div style={{ marginTop: "20px" }}>
                {task.tags.map(t => (
                    <span key={t} onClick={() => handleRemoveTag(t)} style={{ marginRight: "20px", backgroundColor: "#969292", width: "fit-content", padding: "0.6em 1.2em", borderRadius: "20px" }}>
                        {t} x
                    </span>
                ))}
            </div>}
        </div>
    );
}