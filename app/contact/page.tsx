import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "../icons";
import { PageHero } from "../page-sections";
import { companyName, kwekweMap } from "../profile";

export const metadata: Metadata = {
  title: "Contact",
  description: "Find Makivu Mining’s base in Kwekwe, Midlands Province, Zimbabwe.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Find us in Kwekwe." description="Our base in the Midlands connects us to customers and industry along Zimbabwe’s main road and rail corridor." theme="quarry" />
      <section className="profile-section shell" aria-labelledby="location-title">
        <div className="profile-split">
          <div>
            <h2 id="location-title" className="display">Our location</h2>
            <p>Kwekwe is a long-established mining and industrial town on the main Harare–Bulawayo highway and railway. From this central base we can reach customers in the Midlands, Harare, Bulawayo and beyond quickly and at low cost. We’re also close to the mines, smelters and manufacturers who use coal.</p>
            <Link href="/operations" className="detail-link">Explore what we supply <Icon name="up-right" /></Link>
          </div>
          <div className="location-card">
            <Icon name="pin" />
            <address>
              <strong>{companyName}</strong>
              <span>Kwekwe, Midlands Province<br />Zimbabwe</span>
            </address>
            <a className="button map-button" href={kwekweMap}>View Kwekwe on the map <Icon name="up-right" /></a>
          </div>
        </div>
      </section>
    </>
  );
}
