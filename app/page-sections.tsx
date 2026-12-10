import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";
import { operations } from "./profile";

type PageHeroProps = {
  title: string;
  description: string;
  theme?: "mine" | "quarry" | "coal";
};

export function PageHero({ title, description, theme = "mine" }: PageHeroProps) {
  return (
    <header className={`page-hero page-hero-${theme}`}>
      <div className="shell">
        <h1 className="display">{title}</h1>
        <p className="page-lede">{description}</p>
      </div>
    </header>
  );
}

export function OperationBands({ full = false }: { full?: boolean }) {
  return (
    <div className="operation-bands">
      {operations.map((operation) => (
        <article id={operation.id} className={`operation operation-${operation.id}`} key={operation.id}>
          <div className={`operation-image operation-image-${operation.id}`}>
            <Image src={operation.image} alt="" fill sizes="(min-width: 760px) 53vw, 100vw" unoptimized />
          </div>
          <div className="operation-copy">
            {full ? <h2 className="display">{operation.title}</h2> : <h3 className="display">{operation.title}</h3>}
            <p>{full ? operation.description : operation.summary}</p>
            {full ? (
              <dl className="product-facts">
                <div><dt>What we offer</dt><dd>{operation.offer}</dd></div>
                <div><dt>Who we supply</dt><dd>{operation.customers}</dd></div>
              </dl>
            ) : (
              <Link className="detail-link" href={`/operations#${operation.id}`}>
                Explore {operation.id === "quarry" ? "aggregates" : operation.id} <Icon name="up-right" />
              </Link>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
