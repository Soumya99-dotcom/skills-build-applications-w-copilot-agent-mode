import { Router, Request, Response } from "express";
import prisma from "../lib/prisma";
import { authenticate } from "../middleware/auth/jwt";

const router = Router();

interface Student {
  id: string;
  name: string;
  grade: string;
  createdAt: Date;
}

// GET /api/students
router.get("/", async (req: Request, res: Response) => {
  try {
    const students = await prisma.student.findMany();
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch students" });
  }
});

// GET /api/students/:id
router.get("/:id", async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const student = await prisma.student.findUnique({
      where: { id },
    });
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch student" });
  }
});

// POST /api/students
router.post("/", authenticate, async (req: Request, res: Response) => {
  const { name, grade } = req.body;
  try {
    const newStudent = await prisma.student.create({
      data: { name, grade },
    });
    res.status(201).json(newStudent);
  } catch (error) {
    res.status(500).json({ error: "Failed to create student" });
  }
});

// PUT /api/students/:id
router.put("/:id", authenticate, async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, grade } = req.body;
  try {
    const updatedStudent = await prisma.student.update({
      where: { id },
      data: { name, grade },
    });
    res.json(updatedStudent);
  } catch (error) {
    if ((error as any).code === "P2025") {
      return res.status(404).json({ error: "Student not found" });
    }
    res.status(500).json({ error: "Failed to update student" });
  }
});

// DELETE /api/students/:id
router.delete("/:id", authenticate, async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    await prisma.student.delete({
      where: { id },
    });
    res.status(204).send();
  } catch (error) {
    if ((error as any).code === "P2025") {
      return res.status(404).json({ error: "Student not found" });
    }
    res.status(500).json({ error: "Failed to delete student" });
  }
});

export default router;
