import { sampleStudents } from "../data/sampleStudents";
import { analyzeStudentProgress } from "../utils/studentProgress";

export default function StudentSummary() {
  const result = analyzeStudentProgress(sampleStudents);

  return (
    <div className="max-w-md rounded-xl border bg-white p-6 shadow">
      <h2 className="mb-4 text-2xl font-bold">
        Student Summary
      </h2>

      <p>Pass Count: {result.passCount}</p>
      <p>Fail Count: {result.failCount}</p>
      <p>Average Marks: {result.averageMarks.toFixed(2)}</p>

      <p>
        Topper: {result.topper.name} ({result.topper.marks})
      </p>

      <h3 className="mt-4 font-semibold">
        Failed Students
      </h3>

      <ul className="list-disc pl-5">
        {result.failedStudents.map((student) => (
          <li key={student.id}>
            {student.name} - {student.marks}
          </li>
        ))}
      </ul>
    </div>
  );
}