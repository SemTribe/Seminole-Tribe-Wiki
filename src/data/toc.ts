export type TocNode = {
  id: string;
  label: string;
  children?: TocNode[];
};

export const TOC: TocNode[] = [
  { id: "top", label: "(Top)" },
  { id: "introduction", label: "Introduction" },
  { id: "etymology", label: "Etymology" },
  { id: "map-timeline", label: "1763–1775 Map & Treaty Timeline" },
  { id: "culture", label: "Culture" },
  {
    id: "history",
    label: "History",
    children: [
      { id: "origins", label: "Origins & Pre-Contact Nations" },
      { id: "early-1800s", label: "1700s to Early 1800s" },
      {
        id: "seminole-wars",
        label: "Seminole Wars",
        children: [
          { id: "first-seminole-war", label: "First Seminole War (1816–1818)" },
          { id: "second-seminole-war", label: "Second Seminole War (1835–1842)" },
          { id: "third-seminole-war", label: "Third Seminole War (1855–1858)" },
        ],
      },
      { id: "black-seminoles-john-horse", label: "Black Seminoles & John Horse" },
      { id: "mexico-bahamas", label: "Black Seminoles in Mexico & The Bahamas" },
      { id: "negro-indian-scouts", label: "The Seminole Negro-Indian Scouts" },
      {
        id: "american-civil-war",
        label: "American Civil War",
        children: [
          { id: "florida-neutrality", label: "Florida neutrality" },
          { id: "indian-territory-union", label: "Indian Territory & Union service" },
          { id: "mexico-exodus-scouts", label: "Mexico exodus & Scouts" },
          { id: "treaty-1866", label: "1866 Reconstruction Treaty" },
        ],
      },
      {
        id: "post-seminole-wars",
        label: "Post-Seminole Wars & 20th Century",
        children: [
          { id: "florida-survival", label: "Florida survival & recognition" },
          { id: "dawes-reclassification", label: "Dawes Rolls & reclassification" },
          { id: "land-claims-gaming", label: "Land claims & tribal gaming" },
        ],
      },
    ],
  },
  { id: "political-org", label: "Political and social organization" },
  { id: "languages", label: "Languages" },
  { id: "ethnobotany", label: "Ethnobotany" },
  { id: "music", label: "Music" },
  {
    id: "contemporary",
    label: "Contemporary",
    children: [
      { id: "religion", label: "Religion" },
      {
        id: "land-claims",
        label: "Land claims",
        children: [{ id: "seminole-nation-oklahoma", label: "Seminole Nation of Oklahoma" }],
      },
      {
        id: "florida-seminoles-monuments",
        label: "Florida Seminoles & Monuments",
        children: [
          { id: "seminole-tribe-florida", label: "Seminole Tribe of Florida" },
          { id: "miccosukee-tribe-florida", label: "Miccosukee Tribe of Indians of Florida" },
        ],
      },
      { id: "broken-treaties", label: "Broken treaties" },
      {
        id: "commerce",
        label: "Commerce",
        children: [{ id: "locations-war-monuments", label: "Locations & war monuments" }],
      },
    ],
  },
  { id: "population-history", label: "Population history" },
  { id: "archival-gallery", label: "1800s–1910 Archival Gallery" },
  { id: "see-also", label: "See also" },
  { id: "notes", label: "Notes" },
  { id: "references", label: "References" },
  {
    id: "further-reading",
    label: "Further reading",
    children: [{ id: "primary-sources", label: "Primary sources" }],
  },
  {
    id: "external-links",
    label: "External links",
    children: [
      { id: "university-library-sources", label: "University library sources" },
      { id: "archives-1800-1910", label: "1800s–1910 archives" },
    ],
  },
];

export function flattenToc(nodes: TocNode[] = TOC): TocNode[] {
  const out: TocNode[] = [];
  const walk = (list: TocNode[]) => {
    for (const node of list) {
      out.push(node);
      if (node.children) walk(node.children);
    }
  };
  walk(nodes);
  return out;
}

const CHILDREN = new Map<string, string[]>();
const LABELS = new Map<string, string>();

function indexTree(nodes: TocNode[]) {
  for (const node of nodes) {
    LABELS.set(node.id, node.label);
    const kids = node.children?.map((child) => child.id) ?? [];
    CHILDREN.set(node.id, kids);
    if (node.children) indexTree(node.children);
  }
}
indexTree(TOC);

export function labelFor(id: string): string {
  return LABELS.get(id) ?? id;
}

export function descendantIds(id: string): string[] {
  const out: string[] = [];
  const walk = (current: string) => {
    for (const child of CHILDREN.get(current) ?? []) {
      out.push(child);
      walk(child);
    }
  };
  walk(id);
  return out;
}
