import { plans, programs, schedule, scheduleHeaders, trainers } from "@/data/content";
import type { BookingDay, ServiceType } from "@/types";

export const services: Record<ServiceType, string> = {
  class: "Class", trainer: "Trainer session", plan: "Membership plan",
};
export const items = {
  class: [...programs.map((p) => p.title), ...scheduleHeaders.slice(1)],
  trainer: trainers.map((t) => t.name),
  plan: plans.map((p) => p.name),
};

export function nextWeek(): BookingDay[] {
  const today = new Date();
  return Array.from({ length: 7 }, (_, offset) => {
    const day = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset, 12);
    return {
      date: [day.getFullYear(), day.getMonth() + 1, day.getDate()].map((n) => String(n).padStart(2, "0")).join("-"),
      weekday: day.toLocaleDateString("en-US", { weekday: "short" }),
      label: day.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }),
    };
  });
}

export function slotsFor(type: ServiceType | undefined, item: string, day: BookingDay) {
  const column = scheduleHeaders.indexOf(item) - 1;
  const published = type === "class" && column >= 0
    ? schedule.find((row) => row.day.slice(0, 3) === day.weekday)?.slots[column]
    : undefined;
  const times = ["8:00 am", "10:00 am", "2:00 pm", "5:00 pm"];
  const seed = Array.from(day.date + item).reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const demo = times.map((time, i) => ({ time, full: i === seed % times.length }));
  return published ? [{ time: published, full: false }, ...demo] : demo;
}
