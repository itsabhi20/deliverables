import { useState } from "react";
import { sampleUsers } from "../data/sampleUsers";
import { filterUsers } from "../utils/filterUsers";
import UserCard from "./UserCard";

export default function UserDirectory() {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("");
  const [activeOnly, setActiveOnly] =
    useState(false);

  const filteredUsers = filterUsers(
    sampleUsers,
    query,
    role,
    activeOnly
  );

  return (
    <div className="mt-8 max-w-2xl rounded-xl border bg-gray-50 p-6 shadow">
      <h2 className="mb-4 text-2xl font-bold">
        User Directory
      </h2>

      <input
        type="text"
        placeholder="Search name or email"
        value={query}
        onChange={(e) =>
          setQuery(e.target.value)
        }
        className="mb-3 w-full rounded border p-2"
      />

      <select
        value={role}
        onChange={(e) =>
          setRole(e.target.value)
        }
        className="mb-3 w-full rounded border p-2"
      >
        <option value="">All Roles</option>
        <option value="admin">Admin</option>
        <option value="student">Student</option>
      </select>

      <label className="mb-4 flex items-center gap-2">
        <input
          type="checkbox"
          checked={activeOnly}
          onChange={(e) =>
            setActiveOnly(e.target.checked)
          }
        />
        Active Only
      </label>

      <p className="mb-4 font-medium">
        Results: {filteredUsers.length}
      </p>

      {filteredUsers.length === 0 ? (
        <p>No users found</p>
      ) : (
        <div className="space-y-3">
          {filteredUsers.map((user) => (
            <UserCard
              key={user.id}
              user={user}
            />
          ))}
        </div>
      )}
    </div>
  );
}