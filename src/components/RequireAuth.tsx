import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore.ts";

export default function RequireAuth({ children }: { children: React.ReactNode }) {
  const { accessToken, initialized, fetchMe } = useAuthStore();
  const [valid, setValid] = useState<boolean | null>(null);

  useEffect(() => {
    if (!initialized) return;

    if (!accessToken) {
      setValid(false);
      return;
    }

    fetchMe().then(setValid);
  }, [initialized, accessToken, fetchMe]);

  if (!initialized || valid === null) return null; // or loader

  return valid ? children : <Navigate to="/login" replace />;
}
