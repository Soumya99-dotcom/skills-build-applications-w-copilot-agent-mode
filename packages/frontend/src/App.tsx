import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import WorkoutList from "./components/WorkoutList";
import WorkoutDetail from "./components/WorkoutDetail";
import AddWorkout from "./components/AddWorkout";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <header className="bg-blue-600 text-white p-4">
          <h1 className="text-2xl font-bold">Octofit Tracker</h1>
        </header>
        <main className="container mx-auto p-4">
          <Routes>
            <Route path="/" element={<WorkoutList />} />
            <Route path="/workouts/:id" element={<WorkoutDetail />} />
            <Route path="/add" element={<AddWorkout />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
