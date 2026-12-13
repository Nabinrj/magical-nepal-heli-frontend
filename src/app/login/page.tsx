import Image from "next/image";
import PageHero from "@/components/page-hero";
import LoginForm from "@/components/login-form";
import { company } from "@/data/gw";

export const metadata = {
  title: "Login",
  description: "Sign in to manage your booking with Galaxy World Travels Services.",
};

export default function LoginPage() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Account"
        title={<>Welcome <em>back.</em></>}
        description="Sign in to manage your booking, review your itinerary and stay in touch with our team."
        image={company.heroImage}
        imageAlt="Himalayan mountains"
        crumbs={[{ label: "Login" }]}
      />

      <section className="gw-section gw-section--cream">
        <div className="page-container">
          <div className="auth-wrap" style={{ overflow: "hidden", borderRadius: 12 }}>
            <div className="auth-visual">
              <Image src={company.about.images[0]} alt="Nepal travel" fill sizes="(max-width: 900px) 100vw, 50vw" />
              <div className="auth-visual-copy">
                <span className="eyebrow eyebrow-light">Galaxy World Travels</span>
                <h2>Your journey continues.</h2>
                <p>Manage bookings, share documents and message your trip specialist.</p>
              </div>
            </div>
            <div className="auth-panel">
              <span className="eyebrow">Sign in</span>
              <h1>Member login</h1>
              <p>Enter your details to access your booking dashboard.</p>
              <LoginForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
