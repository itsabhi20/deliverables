import type { User } from "../types/user";

type UserCardProps = {
  user: User;
};

export default function UserCard({
  user,
}: UserCardProps) {
  return (
    <div className="rounded-lg border bg-white p-4 shadow-sm">
      <h3 className="font-semibold">{user.name}</h3>

      <p>{user.email}</p>

      <p>Role: {user.role}</p>

      <p>
        Active: {user.active ? "Yes" : "No"}
      </p>
    </div>
  );
}