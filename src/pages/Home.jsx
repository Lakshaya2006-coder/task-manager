import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="container">
      <h1>Smart Task Manager</h1>
      <p>Manage your daily tasks easily</p>
      <Link to="/dashboard">Go to Dashboard</Link>
    </div>
  );
}