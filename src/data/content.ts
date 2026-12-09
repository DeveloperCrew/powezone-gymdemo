import type { NavLink, Program, ScheduleRow, Skill, Plan, Trainer, Testimonial } from "@/types";

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Programs", href: "#programs" },
  { label: "About", href: "#about" },
  { label: "Schedule", href: "#schedule" },
];

export const programs: Program[] = [
  { title: "PERSONAL TRAINING", description: "One-on-one coaching tailored to your unique goals, schedule, and fitness level.", image: "/images/p1.webp" },
  { title: "STRENGTH TRAINING", description: "Build muscle, increase power, and transform your physique.", image: "/images/p2.webp" },
  { title: "HIIT CLASSES", description: "High-intensity interval training that burns calories and builds endurance in record time.", image: "/images/p3.webp" },
  { title: "FITNESS TRAINING", description: "One-on-one coaching tailored to your unique goals, schedule, and fitness level.", image: "/images/p4.webp" },
];

export const scheduleHeaders = ["Classes", "Flexibility", "Cardio", "HIIT", "Bodybuilding", "Crossfit"];

export const schedule: ScheduleRow[] = [
  { day: "Monday", slots: ["9:00am-1:00pm", "", "11:00am-2:00pm", "9:00am-1:00pm", "9:00am-1:00pm"] },
  { day: "Tuesday", slots: ["", "10:00am-2:00pm", "", "", "9:00am-1:00pm"] },
  { day: "Wed", slots: ["9:00am-2:00pm", "10:00am-2:00pm", "", "11:00am-2:00pm", "9:00am-1:00pm"] },
  { day: "Thursday", slots: ["9:00am-2:00pm", "", "9:00am-1:00pm", "11:00am-2:00pm", ""] },
  { day: "Friday", slots: ["9:00am-2:00pm", "", "9:00am-1:00pm", "11:00am-2:00pm", ""] },
  { day: "Saturday", slots: ["9:00am-1:00pm", "6:00am-1:00pm", "9:00am-1:00pm", "11:00am-2:00pm", "9:00am-1:00pm"] },
];

export const skills: Skill[] = [
  { label: "Fitness Training", value: 94 },
  { label: "Cardio Training", value: 82 },
  { label: "Body Building", value: 88 },
];

export const plans: Plan[] = [
  { name: "Basic Plan", description: "Great for beginners - simple, and effective, with the support you need too get started", price: 299,
    features: ["Access to gym euipment", "Support from certified trainers", "Flexible scheduling", "Online classes", "Community support and motivation"] },
  { name: "Regular Plan", description: "Great for building momentum - structured workouts, and coaching to keep you motivated", price: 399, popular: true,
    features: ["Access to gym euipment", "Support from certified trainers", "Flexible scheduling", "Online classes", "Customized workout plans", "Community support and motivation"] },
  { name: "Premium Plan", description: "Personalized coaching, advanced plans, and priority support for maximum results", price: 599,
    features: ["Access to gym euipment", "Support from certified trainers", "Flexible scheduling", "Online classes", "Customized workout plans", "Extra fitness training"] },
];

export const trainers: Trainer[] = [
  { name: "Mike Ross", role: "Fitness Coach", image: "/images/t1.webp" },
  { name: "Steven Harvey", role: "Bodybuilding Coach", image: "/images/t2.webp" },
  { name: "Donna Paulens", role: "HIIT Coach", image: "/images/t3.webp" },
  { name: "Jessica Williams", role: "Fitness Coach", image: "/images/t4.webp" },
];


export const testimonials: Testimonial[] = [
  { name: "Ashely Paulene", quote: "Joining POWER ZONE has been one of the best decisions I've made for my health. The trainers are super supportive, the environment is motivating, and I've seen real results in both strength and stamina. I feel more confident and energized every day." },
  { name: "Daniel Cruz", quote: "The programs are structured, the coaches are attentive, and the community keeps me coming back every single week." },
  { name: "Maria Lopez", quote: "Flexible scheduling and great classes made it easy to build a routine I actually stick with." },
];

export const footerColumns = [
  { title: "COMPANY", links: [
    { label: "About Us", href: "#about" }, { label: "Pricing Plans", href: "#pricing" },
    { label: "Join POWER ZONE", href: "#join" }, { label: "Our Trainers", href: "#trainers" },
  ] },
  { title: "PROGRAMS", links: [
    { label: "Personal Trainer", href: "#trainers" }, { label: "Group Practice Class", href: "#schedule" },
    { label: "Training Package", href: "#pricing" },
  ] },
];
