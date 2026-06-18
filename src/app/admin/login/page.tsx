import { Suspense } from "react";
import AdminLoginPage from "./AdminLoginClient";

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-zinc-100 dark:bg-zinc-950" />}>
      <AdminLoginPage />
    </Suspense>
  );
}
