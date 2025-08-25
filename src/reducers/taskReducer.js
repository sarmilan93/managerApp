export const taskReducer = (state, action) => {
    switch (action.type) {

        case "ADD_TASK":
            return [...state, action.payload];

        case "UPDATE_STATUS":
            return state.map((task) =>
                task.id === action.id ? { ...task, status: action.status } : task
            );

        case "ADD_TAG":
            return state.map((task) =>
                task.id === action.id && task.tags.length < 3
                    ? { ...task, tags: [...task.tags, action.tag] } : task
            );

        case "DELETE_TAG":
            return state.map((task) =>
                task.id === action.id ? { ...task, tags: task.tags.filter(t => t !== action.tag) } : task
            );

        case "RESET_TASKS":
            return []; 

        default:
            return state;
    }
}