export interface ProjectTask {
  taskId: number;
  name: string;
  description: string;
  duration: number;
  status: "Requested" | "In Progress" | "Completed";
  dateAssigned: string;  // ISO string from backend
}
