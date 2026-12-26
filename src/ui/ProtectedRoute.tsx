import type React from "react";
import { useEffect } from "react";
import { useUser } from "../features/authentication/useUser";
import { useNavigate } from "react-router";

import { Spinner } from "@cassini-ui/react";

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const navigate = useNavigate();

  // 1. Load authenticated user
  const { isPending, isAuthenticated } = useUser();

  // 2. if isAuthenticated Not then redirect to "/login"
  useEffect(() => {
    if (!isAuthenticated && !isPending) navigate("/login", { replace: true });
  }, [isAuthenticated, isPending, navigate]);

  // 3. if loading - Spinner
  if (isPending)
    return (
      <div className="flex h-dvh items-center justify-center bg-(--color-grey-50)">
        <Spinner variant="primary" size="xl" />
      </div>
    );

  // 4. if user is present render app
  if (isAuthenticated) return children;

  return null;
}
