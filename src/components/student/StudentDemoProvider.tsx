"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import {
  demoEducation, demoNotifications, demoPreferredSlugs, demoProfile, demoSavedSlugs,
  type DemoNotification, type DemoProfile, type EducationEntry,
} from "@/data/demo/student";

// Local, in-memory state shared by the student screens so the demo feels connected
// while you click around. It is NOT saved anywhere: a page refresh resets it.
interface StudentDemo {
  profile: DemoProfile;
  setProfile: (p: DemoProfile) => void;
  education: EducationEntry[];
  addEducation: (e: Omit<EducationEntry, "id">) => void;
  removeEducation: (id: string) => void;
  saved: string[];
  toggleSaved: (slug: string) => void;
  preferred: string[];
  setPreferred: (slugs: string[]) => void;
  notifications: DemoNotification[];
  setRead: (id: string, read: boolean) => void;
  markAllRead: () => void;
  /** 0-100, based on filled profile and education fields. */
  completeness: number;
}

const Ctx = createContext<StudentDemo | null>(null);

export function useStudentDemo() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStudentDemo must be used inside StudentDemoProvider");
  return v;
}

export function StudentDemoProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState(demoProfile);
  const [education, setEducation] = useState(demoEducation);
  const [saved, setSaved] = useState(demoSavedSlugs);
  const [preferred, setPreferred] = useState(demoPreferredSlugs);
  const [notifications, setNotifications] = useState(demoNotifications);

  const addEducation = useCallback((e: Omit<EducationEntry, "id">) => setEducation((l) => [...l, { ...e, id: `e${Date.now()}` }]), []);
  const removeEducation = useCallback((id: string) => setEducation((l) => l.filter((x) => x.id !== id)), []);
  const toggleSaved = useCallback((slug: string) => setSaved((l) => (l.includes(slug) ? l.filter((s) => s !== slug) : [...l, slug])), []);
  const setRead = useCallback((id: string, read: boolean) => setNotifications((l) => l.map((n) => (n.id === id ? { ...n, read } : n))), []);
  const markAllRead = useCallback(() => setNotifications((l) => l.map((n) => ({ ...n, read: true }))), []);

  const completeness = useMemo(() => {
    const fields = Object.values(profile);
    const filled = fields.filter((v) => v.trim() !== "").length;
    return ((filled + Math.min(education.length, 2)) / (fields.length + 2)) * 100;
  }, [profile, education]);

  const value: StudentDemo = {
    profile, setProfile, education, addEducation, removeEducation, saved, toggleSaved,
    preferred, setPreferred, notifications, setRead, markAllRead, completeness,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
