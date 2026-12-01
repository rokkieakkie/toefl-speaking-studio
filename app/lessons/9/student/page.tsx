import type { Metadata } from "next";
import LessonNineMaterial from "../../../components/lesson-nine-material";

export const metadata: Metadata = {
  title: "Lesson 9 · Student Page | TOEFL Speaking Studio",
};

export default function LessonNineStudentPage() {
  return (
    <main className="student-lesson-page">
      <LessonNineMaterial studentOnly />
    </main>
  );
}
