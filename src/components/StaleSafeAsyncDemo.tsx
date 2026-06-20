import { useStaleSafeAsync } from "../hooks/useStaleSafeAsync";

function wait(message: string, delayMs: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(message), delayMs);
  });
}

export function StaleSafeAsyncDemo() {
  const { data, loading, error, run, cancel } =
    useStaleSafeAsync<string>();

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "40px auto",
        padding: "24px",
        backgroundColor: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      <h2>C4 — Stale-safe async</h2>

      <p>
        Click <b>Run Slow</b> and then quickly click <b>Run Fast</b>.
        The fast request should win.
      </p>

      <div
        style={{
          display: "flex",
          gap: "12px",
          marginTop: "16px",
        }}
      >
        <button
          style={{
            backgroundColor: "#ef4444",
            color: "white",
            border: "none",
            padding: "10px 16px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
          onClick={() =>
            run(() => wait("Slow finished after 2000ms", 2000))
          }
        >
          Run Slow
        </button>

        <button
          style={{
            backgroundColor: "#22c55e",
            color: "white",
            border: "none",
            padding: "10px 16px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
          onClick={() =>
            run(() => wait("Fast finished after 300ms", 300))
          }
        >
          Run Fast
        </button>

        <button
          style={{
            backgroundColor: "#6b7280",
            color: "white",
            border: "none",
            padding: "10px 16px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
          onClick={cancel}
        >
          Cancel
        </button>
      </div>

      <div
        style={{
          marginTop: "20px",
          padding: "12px",
          backgroundColor: "#f3f4f6",
          borderRadius: "8px",
        }}
      >
        {loading && (
          <p style={{ color: "#2563eb" }}>⏳ Loading...</p>
        )}

        {data && (
          <p style={{ color: "#16a34a" }}>
            ✅ Result: {data}
          </p>
        )}

        {error && (
          <p style={{ color: "#dc2626" }}>
            ❌ Error: {error}
          </p>
        )}
      </div>
    </div>
  );
}