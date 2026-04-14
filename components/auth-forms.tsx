"use client";
import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/browser";
export function ViewerSignupForm() {
  const [message, setMessage] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); const supabase = createClient(); if (!supabase) return setMessage("Add your Supabase environment variables to enable auth.");
    const form = new FormData(e.currentTarget);
    const { error } = await supabase.auth.signUp({ email: String(form.get("email") || ""), password: String(form.get("password") || ""), options: { emailRedirectTo: `${window.location.origin}/auth/callback`, data: { full_name: String(form.get("full_name") || ""), role: "viewer" } } });
    setMessage(error ? error.message : "Viewer account created. Check your email if confirmation is enabled.");
  }
  return <form className="form-grid" onSubmit={onSubmit}><label>Full name<input name="full_name" required /></label><label>Email<input name="email" type="email" required /></label><label>Password<input name="password" type="password" minLength={8} required /></label><button className="button" type="submit">Create viewer account</button>{message ? <div className="note">{message}</div> : null}</form>;
}
export function LoginForm() {
  const [message, setMessage] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); const supabase = createClient(); if (!supabase) return setMessage("Add your Supabase environment variables to enable login.");
    const form = new FormData(e.currentTarget);
    const { error } = await supabase.auth.signInWithPassword({ email: String(form.get("email") || ""), password: String(form.get("password") || "") });
    if (error) return setMessage(error.message); window.location.href = "/account";
  }
  return <form className="form-grid" onSubmit={onSubmit}><label>Email<input name="email" type="email" required /></label><label>Password<input name="password" type="password" required /></label><button className="button" type="submit">Login</button>{message ? <div className="note">{message}</div> : null}</form>;
}
