import type { User } from "../types/user";

export const sampleUsers: User[] = [
  {
    id: 1,
    name: "Abhinav",
    email: "abhinav@gmail.com",
    role: "admin",
    active: true,
  },
  {
    id: 2,
    name: "Rahul",
    email: "rahul@gmail.com",
    role: "student",
    active: false,
  },
  {
    id: 3,
    name: "Sneha",
    email: "sneha@gmail.com",
    role: "student",
    active: true,
  },
];