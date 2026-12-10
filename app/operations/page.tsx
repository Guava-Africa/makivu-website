import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "../icons";
import { OperationBands, PageHero } from "../page-sections";
import { operations } from "../profile";

export const metadata: Metadata = {
  title: "Operations",
  description: "Explore bulk coal, quarry aggregates and building bricks from Makivu Mining in Kwekwe, Zimbabwe.",
};

const reasons = [
  "Reliable supply from our own stockpiles, quarry and brickyard.",
  "A central Kwekwe base for fast delivery.",
  "Competitive prices and flexible order sizes.",
  "One supplier for coal, aggregates and bricks.",
  "A committed team focused on long-term partnerships.",
];

export default function OperationsPage() {
  return (
    <>
      <PageHero title="Materials for industry and construction." description="We supply coal, aggregates and bricks from our stockpiles, quarry and brickyard in Zimbabwe." theme="quarry" />
      <nav className="shell section-links" aria-label="Products and services">
        {operations.map(({ id, title }) => <a key={id} href={`#${id}`}>{title} <Icon name="right" /></a>)}
      </nav>
      <OperationBands full />
      <section className="profile-section shell" aria-labelledby="why-title">
        <div className="profile-split">
          <div>
            <h2 id="why-title" className="display">Why choose Makivu?</h2>
            <Link href="/contact" className="detail-link">Find our Kwekwe base <Icon name="up-right" /></Link>
          </div>
          <ul className="profile-list reasons">
            {reasons.map((reason) => <li key={reason}>{reason}</li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
