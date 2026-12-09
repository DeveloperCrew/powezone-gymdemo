export interface NavLink { label: string; href: string }
export interface Program { title: string; description: string; image: string }
export interface ScheduleRow { day: string; slots: string[] }
export interface Skill { label: string; value: number }
export interface Plan { name: string; description: string; price: number; features: string[]; popular?: boolean }
export interface Trainer { name: string; role: string; image: string }
export interface Testimonial { name: string; quote: string }

export type ServiceType = "class" | "trainer" | "plan";
export interface BookingPreset { type?: ServiceType; item?: string; day?: string; time?: string }
export interface BookingDetails { name: string; email: string; phone: string }
export interface Booking extends BookingDetails {
  id: string;
  type: ServiceType;
  item: string;
  date: string;
  time: string;
}
export interface BookingDay { date: string; weekday: string; label: string }
