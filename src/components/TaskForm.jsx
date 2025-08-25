import { useState } from "react"
import { useTaskContext } from "../context/TaskContext";

export const TaskForm = () => {
    const [name, setName] = useState("");
    const { dispatch } = useTaskContext();

    const handleAdd = () => {
        if(name) {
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
        <div>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Task Name" />
            <button onClick={handleAdd}>Add</button>
        </div>
    );
}