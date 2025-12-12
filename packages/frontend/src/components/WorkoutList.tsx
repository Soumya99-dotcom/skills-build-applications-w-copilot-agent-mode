import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { Workout } from "../api";

const WorkoutList = () => {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWorkouts = async () => {
      try {
        const data = await api.getWorkouts();
        setWorkouts(data);
      } catch (err) {
        console.error("Failed to fetch workouts");
      } finally {
        setLoading(false);
      }
    };

    fetchWorkouts();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Workouts</h2>
        <Link
          to="/add"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Add Workout
        </Link>
      </div>
      <div className="grid gap-4">
        {workouts.map((workout) => (
          <div key={workout.id} className="bg-white p-4 rounded-lg shadow">
            <h3 className="text-xl font-semibold">{workout.title}</h3>
            <p className="text-gray-600">{workout.description}</p>
            <p className="text-sm text-gray-500">
              {new Date(workout.date).toLocaleDateString()} -{" "}
              {workout.durationMinutes} minutes
            </p>
            <p className="text-sm">Student: {workout.student?.name}</p>
            <Link
              to={`/workouts/${workout.id}`}
              className="text-blue-600 hover:underline"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkoutList;
