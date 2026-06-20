import  { memo, useCallback, useMemo, useRef, useState } from "react";
import { usePrevious } from "../hooks/usePrevious";

type User = {
  id: number;
  name: string;
  age: number;
};

const users: User[] = [
  { id: 1, name: "Abhinav", age: 25 },
  { id: 2, name: "Rahul", age: 28 },
  { id: 3, name: "Priya", age: 22 },
];

// Slow function
function computeUserStats(users: User[]) {
  console.log("Computing stats...");

  let total = 0;

  for (let i = 0; i < 100000000; i++) {
    total += i;
  }

  const averageAge =
    users.reduce((sum, user) => sum + user.age, 0) / users.length;

  return {
    totalUsers: users.length,
    averageAge,
  };
}

// Memoized row component
const UserRow = memo(function UserRow({
  user,
  isSelected,
  onSelect,
}: {
  user: User;
  isSelected:boolean;
  onSelect: (id: number) => void;
}) {
  const renderCount = useRef(0);
  renderCount.current++;


  return (
    <div
      style={{
        padding: "15px",
        marginBottom: "10px",
        borderRadius: "10px",
        border: isSelected
          ? "2px solid green"
          : "1px solid lightgray",
        backgroundColor: isSelected ? "#dcfce7" : "#f9fafb",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <h3>{user.name}</h3>
        <p>Age: {user.age}</p>
        <small>Render Count: {renderCount.current}</small>
      </div>

      <button
        onClick={() => onSelect(user.id)}
        style={{
          padding: "8px 15px",
          border: "none",
          borderRadius: "8px",
          backgroundColor: "#2563eb",
          color: "white",
          cursor: "pointer",
        }}
      >
        Select
      </button>
    </div>
  );
});

export function MemoizedListDemo() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [tick, setTick] = useState(0);

  // usePrevious  custom hook use kiya hai
  const previousSelectedId = usePrevious(selectedId);

  // useMemo lagaya haiselctedId) is called
  
  const stats = useMemo(() => {
    return computeUserStats(users);
  }, []);

  // useCallback
  const handleSelect = useCallback((id: number) => {
    setSelectedId(id);
  }, []);

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "40px auto",
        padding: "25px",
        backgroundColor: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
      }}
    >
      <h2>C5 — Memoized List</h2>

      <div
        style={{
          backgroundColor: "#f3f4f6",
          padding: "15px",
          borderRadius: "10px",
          marginBottom: "20px",
        }}
      >
        <p>
          <strong>Total Users:</strong> {stats.totalUsers}
        </p>

        <p>
          <strong>Average Age:</strong> {stats.averageAge}
        </p>

        <p>
          <strong>Current Selected:</strong>{" "}
          {selectedId ?? "None"}
        </p>

        <p>
          <strong>Previous Selected:</strong>{" "}
          {previousSelectedId ?? "None"}
        </p>

        <p>
          <strong>Tick:</strong> {tick}
        </p>
      </div>

      <button
        onClick={() => setTick((prev) => prev + 1)}
        style={{
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          backgroundColor: "#f97316",
          color: "white",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        Tick
      </button>

      {users.map((user) => (
        <UserRow
          key={user.id}
          user={user}
          isSelected={selectedId === user.id}
          onSelect={handleSelect}
        />
      ))}
    </div>
  );
}