import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/student/AuthForms";

export const metadata: Metadata = { title: "Forgot Password" };

export default function StudentForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
