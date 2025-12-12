"use client";
import { useState } from "react";
import { loginWithEmail } from "../core/auth";
import {User} from '../core/userStore';

import { useRouter } from "next/navigation";
 
export default function SignInPage() {
    const setemail=User(
        (state)=>state.setemail
    )
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
 const router = useRouter();
  return (
    <>
      <div className="page-container">
        <div className="auth-card">
          <h1 className="title">Sign In</h1>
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
            onClick={async () => {
              try {
                console.log(email, password);
                await loginWithEmail(email, password);
                alert("Account logged in!");
                setemail(email);
                router.push("/dashboard");
              } catch (error) {
                console.error("Login failed:", error);
                alert("Failed to login. Check your credentials.");
              }
            }}
          >
            Sign In
          </button>
        </div>
      </div>
    </>
  );
}