import { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";

export default function TaskList() {
  const { tasks, deleteTask, toggleTask } = useContext(TaskContext);
  const [search, setSearch] = useState("");

  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        placeholder="Search task..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredTasks.map(task => (
        <div className="task" key={task.id}>
          <span
            onClick={() => toggleTask(task.id)}
            style={{
              textDecoration: task.completed ? "line-through" : "none",
              cursor: "pointer"
            }}
          >
            {task.title}
          </span>
          <button onClick={() => deleteTask(task.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}