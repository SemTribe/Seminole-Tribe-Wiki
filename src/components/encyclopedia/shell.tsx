import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { descendantIds, flattenToc, labelFor, TOC, type TocNode } from "@/data/toc";
import { ArticleBody, type ArticleTab } from "@/components/encyclopedia/article";

function collectText(id: string): string {
  const el = document.getElementById(id);
  if (!el) return "";
  const clone = el.cloneNode(true) as HTMLElement;
  clone.querySelectorAll("[data-search-ignore]").forEach((node) => node.remove());
  if (/^H[1-6]$/.test(el.tagName)) {
    const level = Number(el.tagName.slice(1));
    let sibling = el.nextElementSibling;
    while (sibling) {
      if (/^H[1-6]$/.test(sibling.tagName) && Number(sibling.tagName.slice(1)) <= level) break;
      clone.append(sibling.cloneNode(true));
      sibling = sibling.nextElementSibling;
    }
  }
  return (clone.textContent ?? "").replace(/\s+/g, " ");
}

export function Encyclopedia() {
  return <EncyclopediaFrame />;
}

function EncyclopediaFrame() {
  const [query, setQuery] = useState("");
  const [graphicsOn, setGraphicsOn] = useState(true);
  const [tocOpen, setTocOpen] = useState(true);
  const [mobileToc, setMobileToc] = useState(false);
  const [activeId, setActiveId] = useState("top");
  const [tab, setTab] = useState<ArticleTab>("article");
  const [darkMode, setDarkMode] = useState(false);
  const [blobs, setBlobs] = useState<Record<string, string>>({});
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const saved = localStorage.getItem("seminole-3d");
    if (saved === "0") setGraphicsOn(false);
    else if (window.matchMedia("(prefers-reduced-motion: reduce)").matches && saved !== "1") {
      setGraphicsOn(false);
    }
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("seminole-theme");
    setDarkMode(saved === "dark");
  }, []);

  useEffect(() => {
    document.body.classList.toggle("dark-wiki", darkMode);
  }, [darkMode]);

  useEffect(() => {
    document.body.classList.toggle("graphics-off", !graphicsOn);
  }, [graphicsOn]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target;
      const typing =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        (target instanceof HTMLElement && target.isContentEditable);
      if (event.key === "/" && !typing) {
        event.preventDefault();
        document.getElementById("wikiSearch")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (tab !== "article") return;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("main .content-block[id], #top"));
    if (nodes.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const id = visible[0]?.target.id;
        if (id) setActiveId(id);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [tab, query]);

  useEffect(() => {
    if (tab !== "article") return;
    const next: Record<string, string> = {};
    document.querySelectorAll<HTMLElement>("main .content-block[id]").forEach((node) => {
      next[node.id] = collectText(node.id);
    });
    setBlobs(next);
  }, [tab]);

  useEffect(() => {
    if (!graphicsOn) return;
    const cards = Array.from(document.querySelectorAll<HTMLElement>(".tilt-card"));
    const cleanups: Array<() => void> = [];
    cards.forEach((card) => {
      let frame = 0;
      const onMove = (event: MouseEvent) => {
        if (frame) cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const relX = (event.clientX - rect.left) / rect.width;
          const relY = (event.clientY - rect.top) / rect.height;
          const rotateX = (0.5 - relY) * 8;
          const rotateY = (relX - 0.5) * 8;
          card.style.transform = `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.012, 1.012, 1.012)`;
        });
      };
      const onLeave = () => {
        if (frame) cancelAnimationFrame(frame);
        card.style.transform = "perspective(950px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
      };
      card.addEventListener("mousemove", onMove);
      card.addEventListener("mouseleave", onLeave);
      cleanups.push(() => {
        card.removeEventListener("mousemove", onMove);
        card.removeEventListener("mouseleave", onLeave);
        onLeave();
      });
    });
    return () => cleanups.forEach((fn) => fn());
  }, [graphicsOn, tab]);

  const toggleGraphics = () => {
    setGraphicsOn((current) => {
      const next = !current;
      localStorage.setItem("seminole-3d", next ? "1" : "0");
      return next;
    });
  };

  const toggleTheme = () => {
    setDarkMode((current) => {
      const next = !current;
      localStorage.setItem("seminole-theme", next ? "dark" : "light");
      return next;
    });
  };

  const blobFor = useCallback(
    (id: string) => `${labelFor(id)} ${blobs[id] ?? ""}`.toLowerCase(),
    [blobs],
  );

  const visible = useCallback(
    (id: string) => {
      const q = query.trim().toLowerCase();
      if (!q) return true;
      if (blobFor(id).includes(q)) return true;
      return descendantIds(id).some((child) => blobFor(child).includes(q));
    },
    [blobFor, query],
  );

  const jump = (id: string) => {
    setTab("article");
    setMobileToc(false);
    window.setTimeout(() => {
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      el.classList.add("is-target");
      window.setTimeout(() => el.classList.remove("is-target"), 1600);
      setActiveId(id);
    }, 30);
  };

  const noHits = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || tab !== "article") return false;
    return flattenToc().every((node) => node.id === "top" || !blobFor(node.id).includes(q));
  }, [blobFor, query, tab]);

  return (
    <>
      <a className="skip-link" href="#article-start">
        Skip to article
      </a>
      <NeonField />
      <div className="patchwork-ribbon" />
      <header className="wiki-topbar">
        <div className="topbar-left">
          <button
            className="menu-launch"
            type="button"
            aria-expanded={mobileToc}
            onClick={() => setMobileToc((open) => !open)}
          >
            {mobileToc ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            Contents
          </button>
          <div className="emblem-3d" title="Seminole tribal colors">
            <span className="band-black" />
            <span className="band-red" />
            <span className="band-yellow" />
            <span className="band-white" />
          </div>
          <div className="site-brand">
            <span className="brand-main">SEMINOLE</span>
            <span className="brand-sub">Unconquered Historical & Archival Encyclopedia</span>
          </div>
        </div>
        <div className="topbar-right">
          <input
            id="wikiSearch"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter sections or monuments..."
            aria-label="Filter sections or monuments"
          />
          <button
            className="btn-3d theme-toggle"
            type="button"
            aria-pressed={darkMode}
            onClick={toggleTheme}
          >
            Theme: {darkMode ? "Dark" : "Light"}
          </button>
          <button
            id="toggle3D"
            className="btn-3d"
            type="button"
            aria-pressed={graphicsOn}
            onClick={toggleGraphics}
          >
            3D graphics: {graphicsOn ? "On" : "Off"}
          </button>
        </div>
      </header>

      <div className="wiki-container">
        <aside className={mobileToc ? "wiki-sidebar is-open" : "wiki-sidebar"}>
          <div className="sidebar-card tilt-card">
            <div className="toc-header">
              <h2>Contents</h2>
              <button
                className="btn-mini"
                type="button"
                aria-expanded={tocOpen}
                onClick={() => setTocOpen((open) => !open)}
              >
                {tocOpen ? "Hide" : "Show"}
              </button>
            </div>
            {tocOpen ? (
              <nav id="tocNav" className="toc" aria-label="Contents">
                <ul className="toc-list">
                  {TOC.map((node) => (
                    <TocBranch
                      key={node.id}
                      node={node}
                      activeId={activeId}
                      collapsed={collapsed}
                      visible={visible}
                      onToggle={(id) =>
                        setCollapsed((current) => ({ ...current, [id]: !current[id] }))
                      }
                      onJump={jump}
                    />
                  ))}
                </ul>
              </nav>
            ) : null}
          </div>
        </aside>

        <main className="wiki-article" id="article-start">
          <header className="article-header" id="top">
            <h1>Seminole</h1>
            <div className="article-tabs" role="tablist" aria-label="Article views">
              {(
                [
                  ["article", "Article"],
                  ["library", "University library sources"],
                  ["archives", "1800s–1910 archives"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={tab === id}
                  className={tab === id ? "tab is-active" : "tab"}
                  onClick={() => setTab(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </header>
          <p className="hatnote">
            Collegiate historical reference. Choose a title in Contents to open that passage. Highlighted
            citations open the source page.
          </p>

          {tab === "article" ? <Infobox /> : null}
          <ArticleBody
            query={query}
            visible={visible}
            tab={tab}
          />

          {noHits ? (
            <p className="empty-filter">Nothing on this page matches “{query.trim()}”.</p>
          ) : null}
        </main>
      </div>
    </>
  );
}

function TocBranch({
  node,
  activeId,
  collapsed,
  visible,
  onToggle,
  onJump,
}: {
  node: TocNode;
  activeId: string;
  collapsed: Record<string, boolean>;
  visible: (id: string) => boolean;
  onToggle: (id: string) => void;
  onJump: (id: string) => void;
}) {
  if (!visible(node.id)) return null;
  const hasKids = (node.children?.length ?? 0) > 0;
  const isCollapsed = collapsed[node.id] === true;
  return (
    <li>
      <div className="toc-row">
        {hasKids ? (
          <button
            type="button"
            className="caret"
            aria-expanded={!isCollapsed}
            aria-label={isCollapsed ? `Expand ${node.label}` : `Collapse ${node.label}`}
            onClick={() => onToggle(node.id)}
          >
            {isCollapsed ? <ChevronRight aria-hidden="true" /> : <ChevronDown aria-hidden="true" />}
          </button>
        ) : (
          <span className="caret-spacer" />
        )}
        <a
          href={`#${node.id}`}
          className={activeId === node.id ? "is-active" : undefined}
          onClick={(event) => {
            event.preventDefault();
            onJump(node.id);
          }}
        >
          {node.label}
        </a>
      </div>
      {hasKids && !isCollapsed ? (
        <ul>
          {node.children?.map((child) => (
            <TocBranch
              key={child.id}
              node={child}
              activeId={activeId}
              collapsed={collapsed}
              visible={visible}
              onToggle={onToggle}
              onJump={onJump}
            />
          ))}
        </ul>
      ) : null}
    </li>
  );
}

function Infobox() {
  return (
    <aside className="wiki-infobox tilt-card">
      <figure className="infobox-photo">
        <img
          src={`${import.meta.env.BASE_URL}assets/images/pc1324.jpg`}
          alt="Seminole woman carrying a child, Florida Memory item PC1324"
        />
        <figcaption>
          <a href="https://floridamemory.com/items/show/157663" target="_blank" rel="noopener noreferrer">
            Seminole Indian and Papoose, Miami, Fla. — Florida Memory, item 157663
          </a>
        </figcaption>
      </figure>
      <div className="infobox-title">Seminole people</div>
      <p className="infobox-subtitle">Yat'siminoli · Cimarrón (“wild / free people”)</p>
      <div className="infobox-stripes" aria-hidden="true">
        <span className="s-black" />
        <span className="s-red" />
        <span className="s-yellow" />
        <span className="s-white" />
      </div>
      <table className="infobox-table">
        <tbody>
          <tr>
            <th>Regions</th>
            <td>Florida, Oklahoma, Texas (Brackettville), Coahuila (Nacimiento, Mexico), Andros Island (Bahamas)</td>
          </tr>
          <tr>
            <th>Languages</th>
            <td>Maskókî (Creek), Mikasuki (Hitchiti), Afro-Seminole Creole, English</td>
          </tr>
          <tr>
            <th>Key leaders</th>
            <td>Osceola, Abiaka (Sam Jones), Billy Bowlegs, Micanopy, John Horse, John Jefferson</td>
          </tr>
          <tr>
            <th>Tribal colors</th>
            <td>Black (west), red (north), yellow (east), white (south)</td>
          </tr>
        </tbody>
      </table>
    </aside>
  );
}

function NeonField() {
  return (
    <div className="neon-bg-layer" aria-hidden="true">
      <svg className="neon-symbol sym-1" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="50" />
        <circle cx="60" cy="60" r="14" />
        <line x1="60" y1="10" x2="60" y2="110" />
        <line x1="10" y1="60" x2="110" y2="60" />
      </svg>
      <svg className="neon-symbol sym-2" viewBox="0 0 120 120">
        <polygon points="60,10 110,60 60,110 10,60" />
        <polygon points="60,28 92,60 60,92 28,60" />
        <polygon points="60,46 74,60 60,74 46,60" />
      </svg>
      <svg className="neon-symbol sym-3" viewBox="0 0 120 120">
        <line x1="20" y1="20" x2="100" y2="100" />
        <polyline points="82,100 100,100 100,82" />
        <line x1="100" y1="20" x2="20" y2="100" />
        <polyline points="38,100 20,100 20,82" />
      </svg>
      <svg className="neon-symbol sym-4" viewBox="0 0 120 120">
        <polygon points="60,8 72,44 112,44 80,68 92,106 60,82 28,106 40,68 8,44 48,44" />
      </svg>
      <svg className="neon-symbol sym-5" viewBox="0 0 140 100">
        <polyline points="10,30 45,50 70,25 95,50 130,30" />
        <polyline points="25,55 55,70 70,50 85,70 115,55" />
      </svg>
    </div>
  );
}
