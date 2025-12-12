import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api, { Workout } from "../api";

const WorkoutDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [workout, setWorkout] = useState<Workout | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWorkout = async () => {
      if (!id) return;
      try {
        const data = await api.getWorkout(id);
        setWorkout(data);
      } catch (err) {
        console.error("Failed to fetch workout");
      } finally {
        setLoading(false);
      }
    };

    fetchWorkout();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!workout) return <div>Workout not found</div>;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">{workout.title}</h2>
      <p className="text-gray-600 mb-2">{workout.description}</p>
      <p className="mb-2">
        <strong>Date:</strong> {new Date(workout.date).toLocaleDateString()}
      </p>
      <p className="mb-2">
        <strong>Duration:</strong> {workout.durationMinutes} minutes
      </p>
      <p className="mb-4">
        <strong>Student:</strong> {workout.student?.name} (
        {workout.student?.grade})
      </p>
      <Link
        to="/"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Back to List
      </Link>
    </div>
  );
};

export default WorkoutDetail;
