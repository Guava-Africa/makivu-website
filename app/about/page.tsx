import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "../icons";
import { PageHero } from "../page-sections";
import { companyName } from "../profile";

export const metadata: Metadata = {
  title: "About Makivu",
  description: "Meet Makivu Mining, a Zimbabwean mining and minerals company based in Kwekwe, and learn about its mission, values and commitments.",
};

const values = [
  ["Reliability", "We deliver on time, every time."],
  ["Safety", "We put the safety of our people and partners first."],
  ["Integrity", "We do business honestly and transparently."],
  ["Responsibility", "We care for the environment and our communities."],
  ["Growth", "We keep improving and expanding to create value."],
];

const commitments = [
  ["Health and safety", "We use safe work practices and protective equipment at all our sites."],
  ["Environment", "We manage land responsibly, control dust and rehabilitate worked areas."],
  ["Community", "We create local jobs, work with local suppliers and support community projects in Kwekwe."],
  ["Compliance", "We operate within Zimbabwe’s mining, environmental and labour laws."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="Rooted in Kwekwe." description={`${companyName} is a Zimbabwean mining and minerals company based in Kwekwe, Midlands Province.`} />
      <section className="profile-section shell" aria-labelledby="company-story">
        <div className="profile-split">
          <div>
            <h2 id="company-story" className="display">Our company</h2>
            <p>We started by meeting day-to-day demand from industry and construction. Today we stockpile and distribute coal, operate a quarry and make bricks. Our long-term goal is to become a diversified mining group with operations in coal, chrome, lithium and copper.</p>
            <Link href="/operations" className="detail-link">Explore our operations <Icon name="up-right" /></Link>
          </div>
          <dl className="profile-list">
            <div><dt>Our vision</dt><dd>To be a leading, diversified Zimbabwean mining group that adds value to the country’s mineral resources.</dd></div>
            <div><dt>Our mission</dt><dd>To supply coal, aggregates and building materials reliably and at competitive prices, and to grow responsibly into mineral mining and smelting.</dd></div>
          </dl>
        </div>
      </section>
      <section className="profile-section profile-panel" aria-labelledby="values-title">
        <div className="shell profile-split">
          <h2 id="values-title" className="display">Our values</h2>
          <dl className="profile-list">
            {values.map(([term, definition]) => <div key={term}><dt>{term}</dt><dd>{definition}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="profile-section shell" aria-labelledby="commitment-title">
        <div className="profile-split">
          <div><h2 id="commitment-title" className="display">Our commitment</h2><p>We run a safe, responsible and community-focused business.</p></div>
          <dl className="profile-list">
            {commitments.map(([term, definition]) => <div key={term}><dt>{term}</dt><dd>{definition}</dd></div>)}
          </dl>
        </div>
      </section>
    </>
  );
}
