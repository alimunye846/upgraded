"use client";
import { FormEvent, useState } from "react";
export function VideoEditor({ id, title, description, published }: { id: string; title: string; description: string | null; published: boolean }) {
  const [message, setMessage] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = new FormData(e.currentTarget);
    const res = await fetch(`/api/videos/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title: String(form.get("title") || ""), description: String(form.get("description") || ""), published: String(form.get("published") || "false") === "true" }) });
    const json = await res.json(); setMessage(res.ok ? "Saved." : json.error || "Save failed.");
  }
  return <form className="form-grid top-gap" onSubmit={onSubmit}><div className="form-row"><label>Title<input name="title" defaultValue={title} required /></label><label>Status<select name="published" defaultValue={String(published)}><option value="false">Draft</option><option value="true">Published</option></select></label></div><label>Description<textarea name="description" defaultValue={description ?? ""} /></label><button className="button" type="submit">Save</button>{message ? <div className="note">{message}</div> : null}</form>;
}
