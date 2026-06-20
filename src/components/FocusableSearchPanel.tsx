import { useState } from "react";
import { useFocusOnMount } from "../hooks/useFocusOnMount";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function FocusableSearchPanel() {
  const [search, setSearch] = useState("");

  const inputRef = useFocusOnMount<HTMLInputElement>();

  useDocumentTitle(
    search
      ? `Searching: ${search}`
      : "Student Search"
  );

  return (
    <div>
      <h2>Student Search</h2>

      <input
        ref={inputRef}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search students..."
      />

      <p>Search Term: {search}</p>
    </div>
  );
}