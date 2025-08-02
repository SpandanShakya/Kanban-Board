import React, { useState } from "react";
import { useDrag } from "react-dnd";
import { Card, CardContent, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { ProjectTask } from "../Types";
import EditTaskDialog from "./EditTaskDialog";

interface TaskCardProps {
  task: ProjectTask;
  onUpdateTask: (task: ProjectTask) => void;
  onDeleteTask: (taskId: number) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onUpdateTask,
  onDeleteTask,
}) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "TASK",
    item: { task },
    collect: (monitor) => ({ isDragging: monitor.isDragging() }),
  }));

  const [openDialog, setOpenDialog] = useState(false);

  return (
    <>
      <Card
        className="task-card"
        ref={drag}
        sx={{
          opacity: isDragging ? 0.5 : 1,
          marginBottom: 2,
          cursor: "grab",
        }}
      >
        <CardContent>
          <div className="task-title">
            {task.name}
            <IconButton
              onClick={() => setOpenDialog(true)}
              sx={{ float: "right" }}
            >
              <MenuIcon />
            </IconButton>
          </div>
          <p className="task-description">{task.description}</p>
          <div className="task-meta">
            <span
              className={`duration-badge ${
                task.duration <= 3 ? "duration-green" : "duration-yellow"
              }`}
            >
              ⏱ {task.duration}d
            </span>
          </div>
        </CardContent>
      </Card>
      <EditTaskDialog
        open={openDialog}
        handleClose={() => setOpenDialog(false)}
        task={task}
        onUpdateTask={onUpdateTask}
        onDeleteTask={onDeleteTask}
      />
    </>
  );
};

export default TaskCard;
