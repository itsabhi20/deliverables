import type { Student } from "../types/student";

export function analyzeStudentProgress(students: Student[]) {
  const passCount = students.filter(
    (student) => student.marks >= 40
  ).length;

  const failCount = students.filter(
    (student) => student.marks < 40
  ).length;

  const totalMarks = students.reduce(
    (sum, student) => sum + student.marks,
    0
  );

  const averageMarks = totalMarks / students.length;
  const topper = students.reduce((top, student) =>
    student.marks > top.marks ? student : top
  );

  const failedStudents = students.filter(
    (student) => student.marks < 40
  );

  return {
    passCount,
    failCount,
    averageMarks,
    topper,
    failedStudents,
  };
}