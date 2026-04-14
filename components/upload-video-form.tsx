"use client";
import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/browser";
export function UploadVideoForm() {
  const [message, setMessage] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); const supabase = createClient(); if (!supabase) return setMessage("Add your Supabase environment variables to enable uploads.");
    const form = e.currentTarget; const data = new FormData(form); const videoFile = (form.elements.namedItem("video") as HTMLInputElement)?.files?.[0]; const thumbFile = (form.elements.namedItem("thumbnail") as HTMLInputElement)?.files?.[0]; if (!videoFile) return setMessage("Please choose a video file.");
    const { data: authData } = await supabase.auth.getUser(); if (!authData.user) return setMessage("Please log in again."); const userId = authData.user.id;
    const videoPath = `${userId}/${Date.now()}-${videoFile.name.replace(/[^a-zA-Z0-9._-]/g, '-')}`; const v = await supabase.storage.from("videos").upload(videoPath, videoFile, { upsert: false }); if (v.error) return setMessage(v.error.message);
    let thumbnailPath: string | null = null; if (thumbFile) { thumbnailPath = `${userId}/${Date.now()}-${thumbFile.name.replace(/[^a-zA-Z0-9._-]/g, '-')}`; const t = await supabase.storage.from("thumbnails").upload(thumbnailPath, thumbFile, { upsert: false }); if (t.error) return setMessage(t.error.message); }
    const res = await fetch("/api/videos", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title: String(data.get("title") || ""), description: String(data.get("description") || ""), content_type: String(data.get("content_type") || "video"), published: String(data.get("published") || "false") === "true", video_path: videoPath, thumbnail_path: thumbnailPath }) });
    const json = await res.json(); setMessage(res.ok ? "Content created." : json.error || "Could not create content."); if (res.ok) form.reset();
  }
  return <form className="form-grid" onSubmit={onSubmit}><div className="form-row"><label>Title<input name="title" required /></label><label>Content type<select name="content_type" defaultValue="video"><option value="video">Long video</option><option value="short">Short</option><option value="live">Live event</option><option value="podcast">Podcast</option></select></label></div><label>Description<textarea name="description" /></label><div className="form-row"><label>Video file<input name="video" type="file" accept="video/*" required /></label><label>Thumbnail<input name="thumbnail" type="file" accept="image/*" /></label></div><label>Status<select name="published" defaultValue="false"><option value="false">Draft</option><option value="true">Published</option></select></label><button className="button" type="submit">Upload content</button>{message ? <div className="note">{message}</div> : null}</form>;
}
