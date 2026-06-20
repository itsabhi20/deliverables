import { useState } from "react";

type Status =
  | "idle"
  | "loading"
  | "success"
  | "error";

export function useSimulatedUser() {
  const [status, setStatus] =
    useState<Status>("idle");

  function loadSuccess() {
    setStatus("loading");

    setTimeout(() => {
      setStatus("success");
    }, 500);
  }

  function loadFailure() {
    setStatus("loading");

    setTimeout(() => {
      setStatus("error");
    }, 500);
  }

  function reset() {
    setStatus("idle");
  }

  return {
    status,
    loadSuccess,
    loadFailure,
    reset,
  };
}