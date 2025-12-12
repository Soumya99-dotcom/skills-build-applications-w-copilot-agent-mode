import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Create user
  const hashedPassword = await bcrypt.hash("teacherpass", 10);
  await prisma.user.create({
    data: {
      username: "teacher",
      passwordHash: hashedPassword,
    },
  });

  // Create students
  const student1 = await prisma.student.create({
    data: {
      name: "Alice Johnson",
      grade: "10th",
    },
  });

  const student2 = await prisma.student.create({
    data: {
      name: "Bob Smith",
      grade: "11th",
    },
  });

  const student3 = await prisma.student.create({
    data: {
      name: "Charlie Brown",
      grade: "9th",
    },
  });

  // Create workouts linked to students
  await prisma.workout.create({
    data: {
      title: "Morning Run",
      description: "A refreshing 5km run",
      date: new Date("2025-12-12T08:00:00Z"),
      durationMinutes: 30,
      studentId: student1.id,
    },
  });

  await prisma.workout.create({
    data: {
      title: "Weight Training",
      description: "Upper body strength workout",
      date: new Date("2025-12-11T18:00:00Z"),
      durationMinutes: 45,
      studentId: student2.id,
    },
  });

  await prisma.workout.create({
    data: {
      title: "Yoga Session",
      description: "Relaxing yoga for flexibility",
      date: new Date("2025-12-10T10:00:00Z"),
      durationMinutes: 60,
      studentId: student3.id,
    },
  });

  console.log("Seeding completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
