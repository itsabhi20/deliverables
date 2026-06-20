import { useEffect, useState } from "react";
import { useDebouncedValue } from "../hooks/useDebouncedValue";

const DebouncedUserSearch = () => {
  const [typed, setTyped] = useState<string>("");

  const searching = useDebouncedValue(typed, 500);

  useEffect(() => {
    if (!searching.trim()) return;

    console.log("Searching:", searching);

    // API Call here if some wants to do api calling
  }, [searching]);

  return (
    <div>
      <h2>Debounced Search</h2>

      <input
        type="text"
        value={typed}
        onChange={(e) => setTyped(e.target.value)}
        placeholder="Search user..."
      />

      <p>
        <strong>Typed:</strong> {typed}
      </p>

      <p>
        <strong>Searching:</strong> {searching}
      </p>
    </div>
  );
};

export default DebouncedUserSearch;