type ColumnId = "todo" | "inProgress" | "review" | "done";
type Priority = "Highest" | "High" | "Medium" | "Low";

type BoardTask = {
  id: string;
  key: string;
  title: string;
  assignee: string;
  points: number;
  priority: Priority;
};

type BoardState = Record<ColumnId, BoardTask[]>;

type DropTarget = {
  columnId: ColumnId;
  index: number;
};

type DragItem = {
  taskId: string;
};
