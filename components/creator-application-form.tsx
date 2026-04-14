"use client";
import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/browser";
const requiredDocs = ["Proof of identity", "Proof of address", "Tax or business evidence", "Additional compliance evidence"];
export function CreatorApplicationForm({ userId }: { userId: string }) {
  const [message, setMessage] = useState("");
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); const supabase = createClient(); if (!supabase) return setMessage("Add your Supabase environment variables to enable creator onboarding.");
    const form = e.currentTarget; const formData = new FormData(form);
    const res = await fetch("/api/creator-application", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ legal_name: String(formData.get("legal_name") || ""), display_name: String(formData.get("display_name") || ""), address_line_1: String(formData.get("address_line_1") || ""), city: String(formData.get("city") || ""), postcode: String(formData.get("postcode") || ""), country: String(formData.get("country") || ""), date_of_birth: String(formData.get("date_of_birth") || ""), tax_reference: String(formData.get("tax_reference") || ""), company_number: String(formData.get("company_number") || "") }) });
    const json = await res.json(); if (!res.ok) return setMessage(json.error || "Could not submit application.");
    const appId = json.application.id as string;
    for (const label of requiredDocs) {
      const input = form.elements.namedItem(label) as HTMLInputElement | null; const file = input?.files?.[0]; if (!file) continue;
      const storagePath = `${userId}/${appId}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '-')}`;
      const upload = await supabase.storage.from("creator-documents").upload(storagePath, file, { upsert: false }); if (upload.error) return setMessage(upload.error.message);
      await fetch("/api/creator-document", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ application_id: appId, document_label: label, storage_path: storagePath, mime_type: file.type || "application/octet-stream", file_size: file.size }) });
    }
    setMessage("Application submitted. Documents uploaded. Status: pending admin review."); form.reset();
  }
  return <form className="form-grid" onSubmit={onSubmit}><div className="form-row"><label>Legal name<input name="legal_name" required /></label><label>Display name / channel name<input name="display_name" required /></label></div><div className="form-row"><label>Address line 1<input name="address_line_1" required /></label><label>City<input name="city" required /></label></div><div className="form-row"><label>Postcode<input name="postcode" required /></label><label>Country<input name="country" defaultValue="United Kingdom" required /></label></div><div className="form-row"><label>Date of birth<input name="date_of_birth" type="date" /></label><label>Tax reference<input name="tax_reference" /></label></div><label>Company number<input name="company_number" /></label>{requiredDocs.map((doc) => <label key={doc}>{doc}<input name={doc} type="file" accept=".pdf,.jpg,.jpeg,.png" /></label>)}<button className="button" type="submit">Submit creator application</button>{message ? <div className="note">{message}</div> : null}</form>;
}
