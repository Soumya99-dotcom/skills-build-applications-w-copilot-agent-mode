import { Router, Request, Response } from "express";
import prisma from "../lib/prisma";
import { authenticate } from "../middleware/auth/jwt";

const router = Router();

interface Workout {
  id: string;
  title: string;
  description?: string;
  date: Date;
  durationMinutes: number;
  studentId: string;
}

// GET /api/workouts
router.get("/", async (req: Request, res: Response) => {
  try {
    const workouts = await prisma.workout.findMany({
      include: { student: true },
    });
    res.json(workouts);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch workouts" });
  }
});

// GET /api/workouts/:id
router.get("/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const workout = await prisma.workout.findUnique({
      where: { id },
      include: { student: true },
    });
    if (!workout) {
      return res.status(404).json({ error: "Workout not found" });
    }
    res.json(workout);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch workout" });
  }
});

// POST /api/workouts
router.post("/", authenticate, async (req: Request, res: Response) => {
  const { title, description, date, durationMinutes, studentId } = req.body;
  try {
    const newWorkout = await prisma.workout.create({
      data: {
        title,
        description,
        date: new Date(date),
        durationMinutes,
        studentId,
      },
      include: { student: true },
    });
    res.status(201).json(newWorkout);
  } catch (error) {
    res.status(500).json({ error: "Failed to create workout" });
  }
});

// PUT /api/workouts/:id
router.put("/:id", authenticate, async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, description, date, durationMinutes, studentId } = req.body;
  try {
    const updatedWorkout = await prisma.workout.update({
      where: { id },
      data: {
        title,
        description,
        date: new Date(date),
        durationMinutes,
        studentId,
      },
      include: { student: true },
    });
    res.json(updatedWorkout);
  } catch (error) {
    if ((error as any).code === "P2025") {
      return res.status(404).json({ error: "Workout not found" });
    }
    res.status(500).json({ error: "Failed to update workout" });
  }
});

// DELETE /api/workouts/:id
router.delete("/:id", authenticate, async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.workout.delete({
      where: { id },
    });
    res.status(204).send();
  } catch (error) {
    if ((error as any).code === "P2025") {
      return res.status(404).json({ error: "Workout not found" });
    }
    res.status(500).json({ error: "Failed to delete workout" });
  }
});

export default router;
