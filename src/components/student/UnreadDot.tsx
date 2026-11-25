"use client";

import { useStudentDemo } from "./StudentDemoProvider";

/** Orange dot on the header bell, shown only while something is unread. */
export function UnreadDot() {
  const { notifications } = useStudentDemo();
  if (!notifications.some((n) => !n.read)) return null;
  return <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-saffron-500" aria-hidden />;
}
