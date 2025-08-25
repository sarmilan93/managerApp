import { useState } from "react"
import { useTaskContext } from "../context/TaskContext";

export const TaskForm = () => {
    const [name, setName] = useState("");
    const { dispatch } = useTaskContext();

    const handleAdd = () => {
        if(name.trim()) {
            dispatch({
                type: "ADD_TASK",
                payload: {
                    id: Date.now().toString(),
                    name,
                    status: "Todo",
                    tags: []
                }
            });
            setName("");
        }
    };

    return (
        <div >
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Task Name" style={{ marginRight: "10px" }} />
            <button onClick={handleAdd}>Add</button>
        </div>
    );
}