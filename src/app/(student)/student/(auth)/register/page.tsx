import type { Metadata } from "next";
import { RegisterForm } from "@/components/student/AuthForms";

export const metadata: Metadata = { title: "Student Registration" };

export default function StudentRegisterPage() {
  return <RegisterForm />;
}
