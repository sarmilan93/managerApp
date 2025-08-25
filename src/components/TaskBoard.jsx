import React from "react";
import { useTaskContext } from "../context/TaskContext";
import { TaskCard } from "./TaskCard";

export const TaskBoard = () => {
  const { tasks } = useTaskContext();

  const columns = ["Todo", "Ongoing", "Completed"];

  return (
    <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
      {columns.map(status => (
        <div key={status} style={{ flex: 1, border: "1px solid black", borderRadius: "6px" }}>
          <h3>{status}</h3>
          {tasks
            .filter(task => task.status === status)
            .map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
        </div>
      ))}
    </div>
  );
};
