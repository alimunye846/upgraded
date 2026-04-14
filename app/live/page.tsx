import { LiveCard } from "@/components/cards";
import { liveNow } from "@/lib/demo-data";
export default function LivePage() { return <main className="section"><div className="container"><div className="panel"><h1>Live</h1><p className="copy">Stream classes, launches, gaming, shopping, and conversations in real time.</p><div className="grid-3 top-gap">{liveNow.map((item) => <LiveCard key={item.id} item={item} />)}</div></div></div></main>; }
