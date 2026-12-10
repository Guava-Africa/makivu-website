import Image from "next/image";
import Link from "next/link";
import { SiteNavigation } from "./homepage-controls";
import { Icon } from "./icons";
import { companyName, navigation } from "./profile";

function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Makivu Mining home">
      <Image src="/makivu/logo.png" alt="" width={154} height={43} unoptimized />
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header id="top" className="site-header">
      <div className="shell header-inner">
        <Brand />
        <SiteNavigation links={navigation} />
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div>
          <Brand />
          <p>Kwekwe, Midlands Province<br />Zimbabwe</p>
        </div>
        <nav aria-label="Footer navigation">
          {navigation.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
      </div>
      <div className="shell footer-bottom">
        <p>© {companyName}</p>
        <a className="footer-affiliation" href="https://africapaciti.com/" target="_blank" rel="noopener noreferrer">
          An Africapaciti company <Icon name="up-right" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a href="#top" className="back-to-top">Back to top <Icon name="up" /></a>
      </div>
    </footer>
  );
}
