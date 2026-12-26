export type TocNode = {
  id: string;
  label: string;
  children?: TocNode[];
};

export const TOC: TocNode[] = [
  { id: "top", label: "(Top)" },
  { id: "intro", label: "Intro" },
  { id: "etymology", label: "Etymology & Maroon Trajectory" },
  { id: "british-map-timeline", label: "1763–1775 Map & Treaty Timeline" },
  { id: "culture", label: "Culture" },
  {
    id: "history",
    label: "History",
    children: [
      {
        id: "origins",
        label: "Origins",
        children: [
          { id: "precontact", label: "Pre-contact nations" },
          { id: "spanish-accounts", label: "Sixteenth-century contact" },
          { id: "colonial-wars", label: "Colonial wars, 1513–1708" },
          { id: "ethnogenesis", label: "Eighteenth-century ethnogenesis" },
        ],
      },
      { id: "1700s-1800s", label: "1700s to early 1800s" },
      {
        id: "seminole-wars",
        label: "Seminole Wars",
        children: [
          { id: "first-seminole-war", label: "First Seminole War" },
          { id: "second-seminole-war", label: "Second Seminole War" },
          { id: "third-seminole-war", label: "Third Seminole War" },
        ],
      },
      { id: "black-seminoles", label: "Black Seminoles & John Horse" },
      { id: "mexico-bahamas", label: "Mexico & Bahamas" },
      { id: "negro-indian-scouts", label: "Negro Indian Scouts" },
    ],
  },
  {
    id: "civil-war",
    label: "American Civil War",
    children: [
      { id: "florida-neutrality", label: "Florida neutrality" },
      { id: "indian-territory", label: "Indian Territory & Union service" },
      { id: "mexico-scouts", label: "Mexico exodus & Scouts" },
      { id: "treaty-1866", label: "1866 Reconstruction Treaty" },
      {
        id: "post-war-20th",
        label: "Post-Seminole Wars & 20th Century",
        children: [
          { id: "florida-survival", label: "Florida survival & recognition" },
          { id: "dawes-rolls", label: "Dawes Rolls & reclassification" },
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
    children: [{ id: "religion", label: "Religion" }],
  },
  {
    id: "land-claims",
    label: "Land claims",
    children: [
      { id: "oklahoma-seminoles", label: "Seminole Nation of Oklahoma" },
      {
        id: "florida-seminoles",
        label: "Florida Seminoles & Monuments",
        children: [
          { id: "seminole-tribe-fl", label: "Seminole Tribe of Florida" },
          { id: "miccosukee-fl", label: "Miccosukee Tribe of Indians of Florida" },
        ],
      },
    ],
  },
  {
    id: "treaties",
    label: "Treaties, Commerce & Monuments",
    children: [
      { id: "monuments", label: "Locations & war monuments" },
    ],
  },
  { id: "population-history", label: "Population history" },
  { id: "archival-photos", label: "1800s–1910 Archival Gallery" },
  { id: "see-also", label: "See also" },
  { id: "notes", label: "Notes" },
  { id: "references", label: "References" },
  {
    id: "further-reading",
    label: "Further reading",
    children: [{ id: "primary-sources", label: "Primary sources" }],
  },
  { id: "external-links", label: "External links" },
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
