"use client";

import { useRegister } from "@/features/auth";
import { useState } from "react";

export default function RegisterPage() {
  const { mutate } = useRegister();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        mutate({ email, password });
      }}
      className="flex flex-col gap-3"
    >
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      <input value={password} onChange={(e) => setPassword(e.target.value)} />
      <button>Register</button>
    </form>
  );
}
