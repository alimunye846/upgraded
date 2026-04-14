import Link from "next/link";
import { getUserAndProfile } from "@/lib/auth";
const links = [["Home","/"],["Explore","/explore"],["Shorts","/shorts"],["Live","/live"],["Subscriptions","/subscriptions"],["Library","/library"],["Inbox","/inbox"],["Studio","/studio"]] as const;
export async function SiteNav() {
  const { user, profile } = await getUserAndProfile();
  return <header className="nav"><div className="container nav-inner"><Link href="/" className="brand"><span className="mark" /><span>yourchannel<small>long video • shorts • live • creator tools</small></span></Link><nav className="nav-links">{links.map(([label,href])=><Link key={href} href={href} className="nav-link">{label}</Link>)}{user ? <Link href="/account" className="nav-link">{profile?.role || 'account'}</Link> : <Link href="/auth/login" className="nav-link">Login</Link>}</nav></div></header>;
}
