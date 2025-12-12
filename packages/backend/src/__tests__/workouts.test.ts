import { describe, it, expect, vi } from "vitest";
import request from "supertest";
import app from "../server";
import prisma from "../lib/prisma";

// Mock Prisma client
vi.mock("../lib/prisma", () => ({
  default: {
    workout: {
      findMany: vi.fn(),
    },
  },
}));

describe("GET /api/workouts", () => {
  it("should return 200 and seeded workouts", async () => {
    const mockWorkouts = [
      {
        id: "1",
        title: "Morning Run",
        description: "A refreshing run",
        date: "2025-12-12T08:00:00.000Z",
        durationMinutes: 30,
        studentId: "1",
        student: { id: "1", name: "Alice", grade: "10th" },
      },
      {
        id: "2",
        title: "Weight Training",
        description: "Upper body workout",
        date: "2025-12-11T18:00:00.000Z",
        durationMinutes: 45,
        studentId: "2",
        student: { id: "2", name: "Bob", grade: "11th" },
      },
    ];

    // Mock the Prisma call
    (prisma.workout.findMany as any).mockResolvedValue(mockWorkouts);

    const response = await request(app).get("/api/workouts");

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockWorkouts);
  });
});
