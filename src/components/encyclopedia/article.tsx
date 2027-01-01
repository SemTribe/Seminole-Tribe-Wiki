import { useMemo } from "react";
import articleMarkup from "@/data/article-content.html?raw";
import { SOURCES } from "@/data/sources";

export type ArticleTab = "article" | "library" | "archives";

export function ArticleBody({
  query,
  visible,
  tab,
}: {
  query: string;
  visible: (id: string) => boolean;
  tab: ArticleTab;
}) {
  const html = useMemo(() => {
    const withAssets = articleMarkup
      .replaceAll('src="pc1324.jpg"', `src="${import.meta.env.BASE_URL}pc1324.jpg"`)
      .replaceAll('src="rc08718.jpg"', `src="${import.meta.env.BASE_URL}rc08718.jpg"`)
      .replaceAll(
        'src="a-man-called-horse.jpg"',
        `src="${import.meta.env.BASE_URL}a-man-called-horse.jpg"`,
      );

    return withAssets.replace(
      /<(section|h[1-6])\b([^>]*\bid="([^"]+)"[^>]*)>/g,
      (_match: string, element: string, attrs: string, id: string) => {
        let nextAttrs = attrs.replace(/\s+hidden(?:="")?/g, "");
        if (/^h[1-6]$/.test(element) && !/\bclass="/.test(nextAttrs)) {
          nextAttrs += ' class="content-block"';
        } else if (/^h[1-6]$/.test(element) && !/\bcontent-block\b/.test(nextAttrs)) {
          nextAttrs = nextAttrs.replace(/\bclass="([^"]*)"/, 'class="$1 content-block"');
        }
        if (!visible(id)) nextAttrs += " hidden";
        return `<${element}${nextAttrs}>`;
      },
    );
  }, [visible]);

  if (tab === "library") {
    const books = SOURCES.filter((source) => source.kind === "press");
    return (
      <div className="source-panel" id="library-view">
        <h2>University library sources</h2>
        <p>
          University press and scholarly books cited in this encyclopedia. Open a title to view its
          publisher information.
        </p>
        <ol className="source-list">
          {books.map((source) => (
            <li key={source.id}>
              {source.href ? (
                <a className="direct-link" href={source.href} target="_blank" rel="noopener noreferrer">
                  {source.title}
                </a>
              ) : (
                <strong>{source.title}</strong>
              )}
              <span className="source-detail">{source.detail}</span>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  if (tab === "archives") {
    return (
      <div className="source-panel" id="archives-view">
        <h2>1800s–1910 archives</h2>
        <p>
          Public collections below hold nineteenth- and early twentieth-century photographs, records,
          and rolls.
        </p>
        <ul className="link-stack">
          <li>
            <a className="direct-link" href="https://www.floridamemory.com" target="_blank" rel="noopener noreferrer">
              Florida Memory, State Archives of Florida
            </a>
          </li>
          <li>
            <a
              className="direct-link"
              href="https://www.archives.gov/research/native-americans/dawes"
              target="_blank"
              rel="noopener noreferrer"
            >
              National Archives — Dawes Rolls
            </a>
          </li>
          <li>
            <a
              className="direct-link"
              href="http://www.johnhorse.com/images/ptour/32.htm"
              target="_blank"
              rel="noopener noreferrer"
            >
              John Jefferson pictorial note, Schomburg / johnhorse.com
            </a>
          </li>
        </ul>
      </div>
    );
  }

  return (
    <div
      className="synced-article-content"
      dangerouslySetInnerHTML={{ __html: html }}
      data-query={query}
    />
  );
}
