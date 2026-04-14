"use client";
import { useState } from "react";
export function AdminActions({ id }: { id: string }) {
  const [message, setMessage] = useState("");
  async function update(status: "approved" | "rejected" | "needs_more_info") {
    const admin_notes = window.prompt("Optional admin note") || "";
    const res = await fetch(`/api/admin/applications/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status, admin_notes }) });
    const json = await res.json(); setMessage(res.ok ? `Application ${status}. Refreshing...` : json.error || "Update failed."); if (res.ok) window.location.reload();
  }
  return <div className="inline-actions"><button className="button" type="button" onClick={() => update("approved")}>Approve</button><button className="button-secondary" type="button" onClick={() => update("needs_more_info")}>Need info</button><button className="button-secondary" type="button" onClick={() => update("rejected")}>Reject</button>{message ? <span className="badge">{message}</span> : null}</div>;
}
