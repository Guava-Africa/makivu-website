import Link from "next/link";
import { HeroScene } from "./homepage-controls";
import { Icon } from "./icons";
import { OperationBands } from "./page-sections";
import { companyName, growth } from "./profile";

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <HeroScene>
          <div className="shell hero-copy">
            <h1 id="hero-title" className="display hero-title">
              <span>Coal at</span>{" "}
              <span>the core.</span>
            </h1>
            <p className="hero-description">
              Makivu supplies coal, aggregates and bricks from Kwekwe to industry and construction across Zimbabwe.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/operations">
                Explore our operations <Icon name="right" />
              </Link>
              <Link className="hero-secondary" href="/about">
                About Makivu <Icon name="up-right" />
              </Link>
            </div>
          </div>
        </HeroScene>
      </section>

      <ul className="facts shell" aria-label="Makivu at a glance">
        <li><Icon name="pin" /><div><small>Our base</small><strong>Kwekwe, Zimbabwe</strong></div></li>
        <li><Icon name="layers" /><div><small>Core business</small><strong>Coal stockpiling &amp; distribution</strong></div></li>
        <li><Icon name="truck" /><div><small>How we supply</small><strong>Bulk orders &amp; site delivery</strong></div></li>
      </ul>

      <section id="operations" className="operations" aria-labelledby="operations-title">
        <div className="section-intro shell">
          <div>
            <h2 id="operations-title" className="display">What we supply.</h2>
          </div>
          <p>From our coal stockpiles, quarry and brickyard, we supply materials for Zimbabwe’s industries and building projects.</p>
        </div>
        <OperationBands />
      </section>

      <section id="company" className="company" aria-labelledby="company-title">
        <div className="shell company-inner">
          <div>
            <h2 id="company-title" className="display">Rooted in Kwekwe.</h2>
            <p className="company-description">Makivu Mining (Pvt) Ltd is a Zimbabwean mining and minerals company based in the Midlands. Our location on the Harare–Bulawayo road and rail corridor connects us to customers across the Midlands, Harare and Bulawayo.</p>
            <Link className="detail-link" href="/about">Learn about Makivu <Icon name="up-right" /></Link>
          </div>
          <div className="company-commitment">
            <Icon name="shield" />
            <div>
              <h3>How we work</h3>
              <p>We prioritise safe work practices, responsible land use and dust control. We support local jobs and suppliers, and rehabilitate worked areas.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="direction" className="direction" aria-labelledby="direction-title">
        <div className="shell direction-inner">
          <div>
            <h2 id="direction-title" className="display">More value<br /> at home.</h2>
            <p>Our long-term plan is to grow into mining and processing, adding more value to Zimbabwe’s minerals here at home.</p>
            <Link className="detail-link" href="/direction">Explore our plans <Icon name="up-right" /></Link>
          </div>
          <div className="growth-plan">
            <h3>Planned areas of growth</h3>
            <ul>
              {growth.map(({ mineral, description }) => (
                <li key={mineral}><strong>{mineral}</strong><span>{description}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div className="shell contact-inner">
          <div>
            <h2 id="contact-title" className="display">Kwekwe, Zimbabwe.</h2>
            <p>{companyName} · Midlands Province</p>
          </div>
          <Link className="button map-button" href="/contact">
            Find our Kwekwe base <Icon name="up-right" />
          </Link>
        </div>
      </section>
    </>
  );
}
