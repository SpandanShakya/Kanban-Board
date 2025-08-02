import React, { useEffect, useState } from "react";
import axios from "axios";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import KanbanColumn from "./components/KanbanColumn";
import AddTaskDialog from "./components/AddTaskDialog";
import { ProjectTask } from "./Types";
import "./App.css";

const API_BASE = "https://localhost:7061/api/KanbanBoard";

const App: React.FC = () => {
  const [tasks, setTasks] = useState<ProjectTask[]>([]);
  const [openAddDialog, setOpenAddDialog] = useState<boolean>(false);

  const fetchTasks = async () => {
    const res = await axios.get<ProjectTask[]>(API_BASE);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const updateTaskStatus = async (
    task: ProjectTask,
    newStatus: ProjectTask["status"]
  ) => {
    const updatedTask = { ...task, status: newStatus };
    await axios.put(`${API_BASE}/${task.taskId}`, updatedTask);
    fetchTasks();
  };

  const handleAddTask = async (
    task: Omit<ProjectTask, "taskId" | "dateAssigned">
  ) => {
    await axios.post(API_BASE, task);
    fetchTasks();
  };

  const handleUpdateTask = async (task: ProjectTask) => {
    await axios.put(`${API_BASE}/${task.taskId}`, task);
    fetchTasks();
  };

  const handleDeleteTask = async (taskId: number) => {
    await axios.delete(`${API_BASE}/${taskId}`);
    fetchTasks();
  };

  const requested = tasks.filter((t) => t.status === "Requested");
  const inProgress = tasks.filter((t) => t.status === "In Progress");
  const completed = tasks.filter((t) => t.status === "Completed");

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="kanban-header">
        <h1 className="kanban-title">My Kanban Board</h1>

        <button
          className="add-task-button"
          color="secondary"
          onClick={() => setOpenAddDialog(true)}
        >
          + Add Task
        </button>

        <AddTaskDialog
          open={openAddDialog}
          handleClose={() => setOpenAddDialog(false)}
          handleAddTask={handleAddTask}
        />
      </div>
      <div className="kanban-container">
        <KanbanColumn
          title="Requested"
          tasks={requested}
          onDrop={(task) => updateTaskStatus(task, "Requested")}
          onUpdateTask={handleUpdateTask}
          onDeleteTask={handleDeleteTask}
        />
        <KanbanColumn
          title="In Progress"
          tasks={inProgress}
          onDrop={(task) => updateTaskStatus(task, "In Progress")}
          onUpdateTask={handleUpdateTask}
          onDeleteTask={handleDeleteTask}
        />
        <KanbanColumn
          title="Completed"
          tasks={completed}
          onDrop={(task) => updateTaskStatus(task, "Completed")}
          onUpdateTask={handleUpdateTask}
          onDeleteTask={handleDeleteTask}
        />
      </div>
    </DndProvider>
  );
};

export default App;
