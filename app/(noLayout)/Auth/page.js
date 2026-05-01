"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Login from "@/component/layout/pages/Auth/Login/Login";
import Signup from "@/component/layout/pages/Auth/Signup/Signup";
import Forgetpassword from "@/component/layout/pages/Auth/Forgetpassword/Forgetpassword";

function AuthContent() {
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab");

  if (tab === "signup") return <Signup />;
  if (tab === "forgot") return <Forgetpassword />;
  return <Login />;
}

export default function AuthPage() {
  return (
    <Suspense>
      <AuthContent />
    </Suspense>
  );
}
