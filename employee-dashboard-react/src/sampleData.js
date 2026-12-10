import { uid } from "./utils.js";

const DAY = 86400000;

// [name, email, department, salary, days ago it was added]
const ROWS = [
  ["Aarav Sharma", "aarav.sharma@peopledesk.io", "Engineering", 1450000, 1],
  ["Priya Patil", "priya.patil@peopledesk.io", "Design", 980000, 2],
  ["Rohan Deshmukh", "rohan.deshmukh@peopledesk.io", "Sales", 760000, 3],
  ["Sneha Kulkarni", "sneha.kulkarni@peopledesk.io", "HR", 690000, 5],
  ["Vikram Joshi", "vikram.joshi@peopledesk.io", "Engineering", 1620000, 9],
  ["Neha Gupta", "neha.gupta@peopledesk.io", "Marketing", 820000, 12],
  ["Karan Mehta", "karan.mehta@peopledesk.io", "Finance", 1100000, 15],
  ["Ananya Iyer", "ananya.iyer@peopledesk.io", "Engineering", 1280000, 21],
  ["Rahul Verma", "rahul.verma@peopledesk.io", "Operations", 640000, 27],
  ["Meera Nair", "meera.nair@peopledesk.io", "Support", 520000, 33],
  ["Arjun Reddy", "arjun.reddy@peopledesk.io", "Sales", 880000, 40],
  ["Divya Menon", "divya.menon@peopledesk.io", "Design", 910000, 48],
];

export const createSampleEmployees = () =>
  ROWS.map(([name, email, department, salary, daysAgo]) => ({
    id: uid(), name, email, department, salary, createdAt: Date.now() - daysAgo * DAY,
  }));
