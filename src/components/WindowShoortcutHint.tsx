import { useEffect, useState } from "react";
import { useEventListener } from "../hooks/useEventListener";

export function WindowShortcutHint() {
  const [showHint, setShowHint] = useState(false);

  useEventListener(window, "keydown", (event) => {
    if (event.key === "?") {
      setShowHint(true);
    }
  });

  useEffect(() => {
    if (!showHint) return;

    const timer = setTimeout(() => {
      setShowHint(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [showHint]);

  return (
    <div>
      {showHint && (
        <p>
          Keyboard Shortcuts:
          <br />
          ? → Show help
        </p>
      )}
    </div>
  );
}