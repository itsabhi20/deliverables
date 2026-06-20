import { useSimulatedUser } from "../hooks/useSimulatedUser";

export default function SimulatedUserLoader() {
  const {
    status,
    loadSuccess,
    loadFailure,
    reset,
  } = useSimulatedUser();

  const isLoading = status === "loading";

  return (
    <div className="mt-8 max-w-lg rounded-xl border bg-white p-6 shadow">
      <h2 className="mb-4 text-2xl font-bold">
        Simulated User Loader
      </h2>

      <p className="mb-4">
        Status: <strong>{status}</strong>
      </p>

      <div className="flex gap-2">
        <button
          onClick={loadSuccess}
          disabled={isLoading}
          className="rounded bg-green-500 px-4 py-2 text-white disabled:opacity-50"
        >
          Load Success
        </button>

        <button
          onClick={loadFailure}
          disabled={isLoading}
          className="rounded bg-red-500 px-4 py-2 text-white disabled:opacity-50"
        >
          Load Failure
        </button>

        <button
          onClick={reset}
          disabled={isLoading}
          className="rounded bg-gray-500 px-4 py-2 text-white disabled:opacity-50"
        >
          Reset
        </button>
      </div>

      {status === "loading" && (
        <p className="mt-4">Loading...</p>
      )}

      {status === "success" && (
        <p className="mt-4 text-green-600">
          User loaded successfully
        </p>
      )}

      {status === "error" && (
        <p className="mt-4 text-red-600">
          Failed to load user
        </p>
      )}
    </div>
  );
}