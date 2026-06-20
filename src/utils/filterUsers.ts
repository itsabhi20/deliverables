import type { User } from "../types/user";

export function filterUsers(
  users: User[],
  query: string,
  role: string,
  activeOnly: boolean
) {
  return users.filter((user) => {
    const matchesQuery =
      user.name.toLowerCase().includes(query.toLowerCase()) ||
      user.email.toLowerCase().includes(query.toLowerCase());

    const matchesRole =
      role === "" || user.role === role;

    const matchesActive =
      !activeOnly || user.active;

    return (
      matchesQuery &&
      matchesRole &&
      matchesActive
    );
  });
}