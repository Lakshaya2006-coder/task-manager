import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import { TaskProvider } from "./context/TaskContext";
import { useState } from "react";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <TaskProvider>
      <div className={darkMode ? "dark" : ""}>
        <button onClick={() => setDarkMode(!darkMode)}>
          Toggle Dark Mode
        </button>

        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </BrowserRouter>
      </div>
    </TaskProvider>
  );
}

export default App;