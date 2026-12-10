import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "../icons";
import { PageHero } from "../page-sections";
import { growth } from "../profile";

export const metadata: Metadata = {
  title: "Our Direction",
  description: "Makivu Mining’s long-term plans for coal, chrome, lithium and copper in Zimbabwe.",
};

export default function DirectionPage() {
  return (
    <>
      <PageHero title="More value at home." description="We plan to grow step by step from distribution into mining and smelting, adding value to Zimbabwe’s minerals here at home." theme="coal" />
      <section className="direction profile-section" aria-labelledby="planned-growth">
        <div className="shell">
          <h2 id="planned-growth" className="display">Planned areas of growth</h2>
          <div className="growth-grid">
            {growth.map(({ mineral, title, description }) => (
              <article key={mineral} className="growth-card">
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <Link href="/operations" className="detail-link">See current operations <Icon name="up-right" /></Link>
        </div>
      </section>
    </>
  );
}
