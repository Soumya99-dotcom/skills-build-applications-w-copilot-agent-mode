import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import WorkoutList from "../WorkoutList";
import api from "../../api";

// Mock the API
vi.mock("../../api", () => ({
  default: {
    getWorkouts: vi.fn(),
  },
}));

describe("WorkoutList", () => {
  it("renders workouts from API", async () => {
    const mockWorkouts = [
      {
        id: "1",
        title: "Morning Run",
        description: "A refreshing run",
        date: "2025-12-12T08:00:00Z",
        durationMinutes: 30,
        studentId: "1",
        student: { id: "1", name: "Alice", grade: "10th" },
      },
    ];

    (api.getWorkouts as any).mockResolvedValue(mockWorkouts);

    render(
      <BrowserRouter>
        <WorkoutList />
      </BrowserRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Morning Run")).toBeInTheDocument();
    });
  });
});
