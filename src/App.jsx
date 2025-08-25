import { useEffect, useRef } from 'react'
import './App.css'
import { TaskForm } from './components/TaskForm'
import { TaskBoard } from './components/TaskBoard';
import { TaskProvider, useTaskContext } from './context/TaskContext'


const Logger = () => {
  const { tasks, dispatch } = useTaskContext();
  const firstPressDone = useRef(false);

  //Log for every 60s
  useEffect(() => {
    const interval = setInterval(() => {
      console.log("Tasks:", JSON.stringify(tasks, null, 2));
    }, 60000);
    return () => clearInterval(interval);
  }, [tasks]);

  const refreshTasks = () => {
    dispatch({ type: "RESET_TASKS" });
  };

  //Esc key event
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (!firstPressDone.current) {
          const confirm = window.confirm("Are you sure you want to refresh? Your progress will be lost.");
          if (confirm) {
            refreshTasks();
            firstPressDone.current = true;
          }
        } else {
          refreshTasks();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return null;
};

function App() {

  return (
    <TaskProvider>
      <h2>Task Manager</h2>
      <TaskForm />
      <TaskBoard />
      <Logger />
    </TaskProvider>
  )

}

export default App
