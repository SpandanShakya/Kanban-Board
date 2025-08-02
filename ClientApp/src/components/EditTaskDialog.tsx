import React, { useState } from "react";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  MenuItem,
} from "@mui/material";
import { ProjectTask } from "../Types";

interface EditTaskDialogProps {
  open: boolean;
  handleClose: () => void;
  task: ProjectTask;
  onUpdateTask: (task: ProjectTask) => void;
  onDeleteTask: (taskId: number) => void;
}

const statusOptions: ProjectTask["status"][] = [
  "Requested",
  "In Progress",
  "Completed",
];

const EditTaskDialog: React.FC<EditTaskDialogProps> = ({
  open,
  handleClose,
  task,
  onUpdateTask,
  onDeleteTask,
}) => {
  const [editedTask, setEditedTask] = useState<ProjectTask>(task);

  const handleUpdate = () => {
    onUpdateTask(editedTask);
    handleClose();
  };

  const handleDelete = () => {
    onDeleteTask(task.taskId);
    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>Edit Task</DialogTitle>
      <DialogContent>
        <TextField
          label="Name"
          fullWidth
          margin="dense"
          value={editedTask.name}
          onChange={(e) =>
            setEditedTask({ ...editedTask, name: e.target.value })
          }
        />
        <TextField
          label="Description"
          fullWidth
          margin="dense"
          value={editedTask.description}
          onChange={(e) =>
            setEditedTask({ ...editedTask, description: e.target.value })
          }
        />
        <TextField
          label="Duration"
          type="number"
          fullWidth
          margin="dense"
          value={editedTask.duration}
          onChange={(e) =>
            setEditedTask({ ...editedTask, duration: +e.target.value })
          }
        />
        <TextField
          select
          label="Status"
          fullWidth
          margin="dense"
          value={editedTask.status}
          onChange={(e) =>
            setEditedTask({
              ...editedTask,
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
        <button className="btn btn-outline-danger" onClick={handleDelete}>
          Delete
        </button>
        <button className="btn btn-light" onClick={handleClose}>
          Cancel
        </button>
        <button className="btn btn-primary" onClick={handleUpdate}>
          Update
        </button>
      </DialogActions>
    </Dialog>
  );
};

export default EditTaskDialog;
