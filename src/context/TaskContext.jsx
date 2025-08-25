import { createContext, useContext, useReducer } from "react";
import { taskReducer } from "../reducers/taskReducer";

const TaskContext = createContext(null);

const initialTask = [];

export const TaskProvider = ({children}) => {

    const [tasks, dispatch] = useReducer(taskReducer, initialTask);

    return (
        <TaskContext.Provider value={{tasks, dispatch}}>
            {children}
        </TaskContext.Provider>
    );

};

export const useTaskContext = () => {
    const context = useContext(TaskContext);

    if(!context){
        throw new Error("Context error!");
    }

    return context;
}