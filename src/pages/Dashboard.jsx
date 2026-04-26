import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

export default function Dashboard() {
  return (
    <div className="container">
      <h2>Task Dashboard</h2>
      <TaskForm />
      <TaskList />
    </div>
  );
}