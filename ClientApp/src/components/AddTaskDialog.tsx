import React, { useState } from "react";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Button,
  TextField,
  MenuItem,
} from "@mui/material";
import { ProjectTask } from "../Types";

interface AddTaskDialogProps {
  open: boolean;
  handleClose: () => void;
  handleAddTask: (task: Omit<ProjectTask, "taskId" | "dateAssigned">) => void;
}

const statusOptions: ProjectTask["status"][] = [
  "Requested",
  "In Progress",
  "Completed",
];

const AddTaskDialog: React.FC<AddTaskDialogProps> = ({
  open,
  handleClose,
  handleAddTask,
}) => {
  const [task, setTask] = useState<
    Omit<ProjectTask, "taskId" | "dateAssigned">
  >({
    name: "",
    description: "",
    duration: 1,
    status: "Requested",
  });

  const handleSubmit = () => {
    handleAddTask(task);
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>Add Task</DialogTitle>
      <DialogContent>
        <TextField
          label="Name"
          fullWidth
          margin="dense"
          value={task.name}
          onChange={(e) => setTask({ ...task, name: e.target.value })}
        />
        <TextField
          label="Description"
          fullWidth
          margin="dense"
          value={task.description}
          onChange={(e) => setTask({ ...task, description: e.target.value })}
        />
        <TextField
          label="Duration"
          type="number"
          fullWidth
          margin="dense"
          value={task.duration}
          onChange={(e) => setTask({ ...task, duration: +e.target.value })}
        />
        <TextField
          select
          label="Status"
          fullWidth
          margin="dense"
          value={task.status}
          onChange={(e) =>
            setTask({
              ...task,
              status: e.target.value as ProjectTask["status"],
            })
          }
        >
          {statusOptions.map((s) => (
            <MenuItem key={s} value={s}>
              {s}
            </MenuItem>
          ))}
        </TextField>
      </DialogContent>
      <DialogActions>
        <button className="btn btn-light" onClick={handleClose}>
          Cancel
        </button>
        <button className="btn btn-primary" onClick={handleSubmit}>
          Add
        </button>
      </DialogActions>
    </Dialog>
  );
};

export default AddTaskDialog;
