import React from "react";
import { useDrop } from "react-dnd";
import TaskCard from "./TaskCard";
import { ProjectTask } from "../Types";

interface KanbanColumnProps {
  title: string;
  tasks: ProjectTask[];
  onDrop: (task: ProjectTask) => void;
  onUpdateTask: (task: ProjectTask) => void;
  onDeleteTask: (taskId: number) => void;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({
  title,
  tasks,
  onDrop,
  onUpdateTask,
  onDeleteTask,
}) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: "TASK",
    drop: (item: { task: ProjectTask }) => onDrop(item.task),
    collect: (monitor) => ({ isOver: monitor.isOver() }),
  }));

  return (
    <div className="kanban-column" ref={drop}>
      <div className="kanban-column-title">{title}</div>
      {tasks.map((task) => (
        <TaskCard
          key={task.taskId}
          task={task}
          onUpdateTask={onUpdateTask}
          onDeleteTask={onDeleteTask}
        />
      ))}
    </div>
  );
};

export default KanbanColumn;
