import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import type { GwPackage } from "@/data/gw";

export default function PackageCard({ item }: { item: GwPackage }) {
  return (
    <Link href={`/packages/${item.slug}`} className="package-card">
      <div className="package-card-media">
        <Image src={item.image} alt={item.title} fill sizes="(max-width: 720px) 100vw, 33vw" />
        <span className="package-card-days"><CalendarDays size={12} /> {item.days} {item.days === 1 ? "Day" : "Days"}</span>
      </div>
      <div className="package-card-body">
        <span className="package-card-region">{item.country} <span className="package-card-category">· {item.category}</span></span>
        <h3>{item.title}</h3>
        <p>{item.summary}</p>
        <div className="package-card-foot">
          <span className="package-card-price">
            <span>Pricing</span>
            <strong className="is-request">Request a current quote</strong>
          </span>
          <span className="package-card-arrow" aria-hidden="true"><ArrowUpRight size={16} /></span>
        </div>
      </div>
    </Link>
  );
}
