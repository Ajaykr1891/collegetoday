import type { Metadata } from "next";
import { LoginForm } from "@/components/student/AuthForms";

export const metadata: Metadata = { title: "Student Login" };

export default function StudentLoginPage() {
  return <LoginForm />;
}
