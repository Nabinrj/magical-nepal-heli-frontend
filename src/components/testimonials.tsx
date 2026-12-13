import Image from "next/image";
import { Star } from "lucide-react";
import { testimonials } from "@/data/gw";

export default function Testimonials() {
  return (
    <div className="testimonial-grid">
      {testimonials.map((item) => (
        <figure className="testimonial-card" key={item.name}>
          <div className="testimonial-stars" aria-label="Five star review">
            {[0, 1, 2, 3, 4].map((star) => <Star key={star} size={13} fill="currentColor" />)}
          </div>
          <blockquote className="testimonial-quote">“{item.quote}”</blockquote>
          <figcaption className="testimonial-person">
            <span className="testimonial-avatar">
              <Image src={item.image} alt={item.name} fill sizes="46px" />
            </span>
            <span>
              <strong>{item.name}</strong>
              <span>{item.role}</span>
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
