import type { ReactNode } from "react";
import { ExternalLink } from "lucide-react";
import { SOURCES, type SourceKind } from "@/data/sources";
import { PhotoRail } from "@/components/encyclopedia/photos";

export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="direct-link" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ExternalLink aria-hidden="true" />
    </a>
  );
}

export function Cite({ n }: { n: number | number[] }) {
  const nums = Array.isArray(n) ? n : [n];
  return (
    <sup className="cite-group">
      [
      {nums.map((num, index) => (
        <span key={num}>
          {index > 0 ? ", " : null}
          <a className="cite" href={`#ref-${num}`}>
            {num}
          </a>
        </span>
      ))}
      ]
    </sup>
  );
}

export function Section({
  id,
  title,
  level = 2,
  hidden = false,
  children,
}: {
  id: string;
  title: string;
  level?: 2 | 3 | 4;
  hidden?: boolean;
  children: ReactNode;
}) {
  const Heading = level === 2 ? "h2" : level === 3 ? "h3" : "h4";
  return (
    <section id={id} className="content-block" hidden={hidden}>
      <Heading>{title}</Heading>
      {children}
      <PhotoRail sectionId={id} />
    </section>
  );
}

export function SourceList({
  kind,
  heading,
  intro,
}: {
  kind: SourceKind | SourceKind[];
  heading: string;
  intro: string;
}) {
  const kinds = Array.isArray(kind) ? kind : [kind];
  const items = SOURCES.filter((source) => kinds.includes(source.kind));
  return (
    <div className="source-panel">
      <h2>{heading}</h2>
      <p>{intro}</p>
      <ol className="source-list">
        {items.map((source) => (
          <li key={source.id} id={`panel-ref-${source.id}`}>
            {source.href ? <Ext href={source.href}>{source.title}</Ext> : <strong>{source.title}</strong>}
            <span className="source-detail">{source.detail}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
