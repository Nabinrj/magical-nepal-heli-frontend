import Link from "next/link";
import { ArrowLeft, Orbit } from "lucide-react";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-mark"><Orbit size={34} strokeWidth={1.2} /></div>
      <span className="eyebrow">404 · PAGE NOT FOUND</span>
      <h1>This journey is <em>off the map.</em></h1>
      <p>The page may have moved, or the address may be incorrect.</p>
      <Link href="/" className="button button-dark"><ArrowLeft size={16} /> Return to Galaxy World</Link>
    </main>
  );
}
