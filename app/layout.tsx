import "./globals.css";
import type { Metadata } from "next";
import { SiteNav } from "@/components/site-nav";
export const metadata: Metadata = { title: "yourchannel", description: "Upgraded multi-format video platform starter" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><SiteNav />{children}</body></html>; }
