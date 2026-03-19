"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";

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

const COLUMN_DEFS: Array<{ id: ColumnId; title: string }> = [
  { id: "todo", title: "To Do" },
  { id: "inProgress", title: "In Progress" },
  { id: "review", title: "In Review" },
  { id: "done", title: "Done" },
];

const INITIAL_BOARD: BoardState = {
  todo: [
    {
      id: "task-1",
      key: "DEV-101",
      title: "Create reusable issue card states",
      assignee: "A. Carter",
      points: 3,
      priority: "High",
    },
    {
      id: "task-2",
      key: "DEV-102",
      title: "Add keyboard focus style to board controls",
      assignee: "M. Lee",
      points: 2,
      priority: "Medium",
    },
  ],
  inProgress: [
    {
      id: "task-3",
      key: "DEV-108",
      title: "Implement drag and drop between columns",
      assignee: "J. Imani",
      points: 5,
      priority: "Highest",
    },
  ],
  review: [
    {
      id: "task-4",
      key: "DEV-110",
      title: "Refine board spacing for tablet view",
      assignee: "R. Khan",
      points: 2,
      priority: "Low",
    },
  ],
  done: [
    {
      id: "task-5",
      key: "DEV-097",
      title: "Establish Jira-inspired color tokens",
      assignee: "T. Doyle",
      points: 3,
      priority: "Medium",
    },
  ],
};

function moveTask(
  board: BoardState,
  taskId: string,
  toColumnId: ColumnId,
  toIndex: number,
): BoardState {
  const sourceColumnId = COLUMN_DEFS.find((column) =>
    board[column.id].some((task) => task.id === taskId),
  )?.id;

  if (!sourceColumnId) {
    return board;
  }

  if (sourceColumnId === toColumnId) {
    const source = [...board[sourceColumnId]];
    const sourceIndex = source.findIndex((task) => task.id === taskId);
    if (sourceIndex < 0) {
      return board;
    }

    const [task] = source.splice(sourceIndex, 1);
    const adjustedIndex = sourceIndex < toIndex ? toIndex - 1 : toIndex;
    const insertIndex = Math.max(0, Math.min(adjustedIndex, source.length));
    source.splice(insertIndex, 0, task);

    return {
      ...board,
      [sourceColumnId]: source,
    };
  }

  const source = [...board[sourceColumnId]];
  const destination = [...board[toColumnId]];
  const sourceIndex = source.findIndex((task) => task.id === taskId);

  if (sourceIndex < 0) {
    return board;
  }

  const [task] = source.splice(sourceIndex, 1);
  const insertIndex = Math.max(0, Math.min(toIndex, destination.length));
  destination.splice(insertIndex, 0, task);

  return {
    ...board,
    [sourceColumnId]: source,
    [toColumnId]: destination,
  };
}

function priorityClass(priority: Priority): string {
  switch (priority) {
    case "Highest":
      return "is-highest";
    case "High":
      return "is-high";
    case "Medium":
      return "is-medium";
    case "Low":
      return "is-low";
    default:
      return "";
  }
}

export function KanbanBoard() {
  const [board, setBoard] = useState<BoardState>(INITIAL_BOARD);
  const [dragItem, setDragItem] = useState<DragItem | null>(null);
  const [dropTarget, setDropTarget] = useState<DropTarget | null>(null);

  const columns = useMemo(
    () => COLUMN_DEFS.map((column) => ({ ...column, tasks: board[column.id] })),
    [board],
  );

  const onDropTask = (columnId: ColumnId, index: number) => {
    if (!dragItem) {
      return;
    }

    setBoard((current) => moveTask(current, dragItem.taskId, columnId, index));
    setDragItem(null);
    setDropTarget(null);
  };

  return (
    <section className="jira-board-shell" aria-label="Kanban board">
      <div className="jira-toolbar">
        <div>
          <h2 className="jira-page-title text-3xl">Sprint Board</h2>
          <p className="jira-subtext mb-0">
            Drag issues across lanes to update workflow status.
          </p>
        </div>
      </div>

      <div className="jira-kanban-grid">
        {columns.map((column) => (
          <section className="jira-kanban-column" key={column.id}>
            <header className="jira-kanban-column-head">
              <h3>{column.title}</h3>
              <span className="jira-kanban-count">{column.tasks.length}</span>
            </header>

            <div
              className={clsx("jira-kanban-lane", {
                "is-drop-target":
                  dropTarget?.columnId === column.id &&
                  dropTarget.index === column.tasks.length,
              })}
              onDragOver={(event) => {
                event.preventDefault();
                setDropTarget({
                  columnId: column.id,
                  index: column.tasks.length,
                });
              }}
              onDrop={(event) => {
                event.preventDefault();
                onDropTask(column.id, column.tasks.length);
              }}
            >
              {column.tasks.map((task, index) => {
                const isDragging = dragItem?.taskId === task.id;
                const isInsertBefore =
                  dropTarget?.columnId === column.id &&
                  dropTarget.index === index &&
                  dragItem?.taskId !== task.id;

                return (
                  <article
                    key={task.id}
                    className={clsx("jira-issue-card", {
                      "is-dragging": isDragging,
                      "is-insert-before": isInsertBefore,
                    })}
                    draggable
                    onDragStart={(event) => {
                      event.dataTransfer.effectAllowed = "move";
                      event.dataTransfer.setData("text/plain", task.id);
                      setDragItem({ taskId: task.id });
                    }}
                    onDragEnd={() => {
                      setDragItem(null);
                      setDropTarget(null);
                    }}
                    onDragOver={(event) => {
                      event.preventDefault();
                      setDropTarget({ columnId: column.id, index });
                    }}
                    onDrop={(event) => {
                      event.preventDefault();
                      onDropTask(column.id, index);
                    }}
                  >
                    <div className="jira-issue-top">
                      <span className="jira-issue-key">{task.key}</span>
                      <span
                        className={clsx(
                          "jira-priority",
                          priorityClass(task.priority),
                        )}
                      >
                        {task.priority}
                      </span>
                    </div>
                    <h4 className="jira-issue-title">{task.title}</h4>
                    <div className="jira-issue-meta">
                      <span>{task.assignee}</span>
                      <span>{task.points} pts</span>
                    </div>
                  </article>
                );
              })}

              {!column.tasks.length && (
                <p className="jira-empty-state">Drop an issue here</p>
              )}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
