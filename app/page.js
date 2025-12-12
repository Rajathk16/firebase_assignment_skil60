"use client";
import { useState } from "react";
import { createAccount } from "./core/auth";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();
 const router = useRouter();
  return (
    <>
      <div className="page-container">
        <div className="auth-card">
          <h1 className="title">Sign Up</h1>
          <input
            type="email"
            placeholder="abc@gmail.com"
            onChange={(event) => setEmail(event.target.value)}  
            required
          />
          <input
            type="password"
            placeholder="XXXXX"
            onChange={(event) => setPassword(event.target.value)} 
            required
          />
          <button
            onClick={ async (event) => {
              await createAccount(email, password);
              alert("Account created! Check your email for verification.");
              router.push("/signin");
            }}
          >
            Sign Up
          </button>
        </div>
      </div>
    </>
  );
}