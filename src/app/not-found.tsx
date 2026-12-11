import Link from "next/link";
import { ArrowLeft, MountainSnow } from "lucide-react";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-mark"><MountainSnow size={34} strokeWidth={1.2} /></div>
      <span className="eyebrow">404 · PAGE NOT FOUND</span>
      <h1>This page is <em>off the map.</em></h1>
      <p>The page may have moved, or the address may be incorrect.</p>
      <Link href="/" className="button button-dark"><ArrowLeft size={16} /> Return home</Link>
    </main>
  );
}
