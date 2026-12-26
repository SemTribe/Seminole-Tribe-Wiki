import { ETYMOLOGY_ROWS, MONUMENTS, TREATY_STOPS } from "@/data/records";
import { SOURCES } from "@/data/sources";
import { Cite, Ext, Section } from "@/components/encyclopedia/widgets";

export type ArticleTab = "article" | "library" | "archives";

function rowVisible(text: string, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return text.toLowerCase().includes(q);
}

export function ArticleBody({
  query,
  visible,
  tab,
  treatyIndex,
  onTreaty,
}: {
  query: string;
  visible: (id: string) => boolean;
  tab: ArticleTab;
  treatyIndex: number;
  onTreaty: (index: number) => void;
}) {
  if (tab === "library") {
    const books = SOURCES.filter((source) => source.kind === "press");
    return (
      <div className="source-panel" id="library-view">
        <h2>University library sources</h2>
        <p>
          University press and scholarly books cited in this encyclopedia. Open a title when a press or
          publisher page is linked. Return to Article to read the sections those notes support.
        </p>
        <ol className="source-list">
          {books.map((source) => (
            <li key={source.id}>
              {source.href ? <Ext href={source.href}>{source.title}</Ext> : <strong>{source.title}</strong>}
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
          Add your own scans to this gallery. Pictures stay in this browser, with a caption you can edit.
          Public collections below are the places to look for nineteenth-century photographs and rolls;
          this page does not copy those images.
        </p>
        <ul className="link-stack">
          <li>
            <Ext href="https://www.floridamemory.com">Florida Memory, State Archives of Florida</Ext>
          </li>
          <li>
            <Ext href="https://www.archives.gov/research/native-americans/dawes">
              National Archives — Dawes Rolls
            </Ext>
          </li>
          <li>
            <Ext href="http://www.johnhorse.com/images/ptour/32.htm">
              John Jefferson pictorial note, Schomburg / johnhorse.com
            </Ext>
          </li>
        </ul>
      </div>
    );
  }

  const showEtymologyRow = (text: string) => {
    if (!query.trim()) return true;
    if (!visible("etymology")) return false;
    const any = ETYMOLOGY_ROWS.some((row) =>
      rowVisible(`${row.dates} ${row.location} ${row.form} ${row.shift}`, query),
    );
    return !any || rowVisible(text, query);
  };

  return (
    <>
      <Section id="intro" title="Intro" hidden={!visible("intro")}>
        <p>
          <strong>Seminole</strong> people are a Muskogean-speaking Indigenous nation that took shape in
          eighteenth-century Florida from Creek migrants and local Florida families. Their towns, clans,
          trade networks, and ceremonial grounds made a distinct society even though kinship still linked
          them to Muscogee communities. At their maximum pre-removal strength, Seminole towns and allied
          Black Seminole settlements together numbered several thousand people; estimates vary, but
          roughly <strong>5,000–7,000</strong> people lived in the broader Florida confederation on the eve
          of the removal wars: about <strong>3,000–5,000</strong> Seminole people and roughly
          <strong>800–1,500</strong> Black Seminoles. These are historical estimates, not a complete census.
          <Cite n={[3, 4, 17]} />
        </p>
        <p>
          <strong>Black Seminoles</strong>, also called <em>Estelusti</em> in Seminole usage, are people of
          African and Indigenous ancestry whose families became politically and militarily allied with
          Seminole towns. Some were born free, others escaped enslavement, and still others came through
          marriage and kinship. They established independent settlements, raised cattle, interpreted,
          negotiated, fought, and held positions of military and diplomatic authority. Their maximum
          nineteenth-century population probably reached <strong>1,000–2,000</strong> in Florida and Indian
          Territory at the peak, with later communities in Texas, Mexico, and the Bahamas.
          <Cite n={[18, 36]} />
        </p>
        <p>
          The <strong>Seminole-Negro Indian Scouts</strong> were a U.S. Army detachment organized mainly
          from the Black Seminole community in Coahuila, Mexico. They entered federal service at Fort
          Duncan and Fort Clark, Texas, in 1870–1872 and served through 1914. An estimated
          <strong>300–500</strong> men served over the detachment’s life; the unit was not a separate tribe and is more accurately described
          as a Black Seminole military community incorporated into the U.S. Army.
          <Cite n={[20, 27, 28]} />
        </p>
        <p>
          The larger Black Seminole freedom story began in the Atlantic Caribbean. Spanish
          <em> cimarrones</em>, English and French <strong>maroons</strong>, and Indigenous communities
          sheltered people escaping slavery. Caribbean maroon populations are difficult to count
          accurately. No single Caribbean-wide census exists, and records survive unevenly. Regional
          estimates place the largest populations in the <strong>tens of thousands</strong>, with some
          scholars counting more than <strong>100,000</strong> people in flight or in maroon settlements
          across Jamaica, Hispaniola, Cuba, Saint-Domingue, and smaller islands during the seventeenth
          and eighteenth centuries. Jamaica alone included Maroon communities numbering in the
          <strong>thousands</strong>, while other islands had bands ranging from dozens to several thousand.
          These figures are population ranges, not a single census. <Cite n={[1, 2, 18, 40]} />
        </p>
        <p>
          Forced removal carried Seminole and Black Seminole families west. After the Second and Third
          Seminole Wars, thousands were sent through the <strong>Trail of Tears</strong> system to Indian
          Territory in present-day Oklahoma. The Dawes Commission later placed Seminole citizens on rolls
          and separated “Seminoles by Blood” from “Seminole Freedmen.” Jim Crow officials and the
          reclassification campaigns associated with Walter Plecker then erased Indigenous identity from
          many public records, changing people classified as Indian to “Negro,” “Colored,” or “Black.”
          <em> $5 Indians</em> were fraudulent claimants who allegedly purchased official favor or witness
          testimony rather than proving descent and community membership. <Cite n={[35, 36, 37, 40, 41]} />
        </p>
      </Section>

      <Section id="etymology" title="Etymology, Maroon Trajectory & Reclassification" hidden={!visible("etymology")}>
        <p>
          The English ethnonym <strong>Seminole</strong> follows the Atlantic path of the word{" "}
          <strong>maroon</strong> and the verb <strong>marooning</strong>. The trail runs from
          sixteenth-century Spanish <em>cimarrón</em> into Muskogean-speaking Florida.{" "}
          <Cite n={[1, 2, 3]} />
        </p>
        <h3>Chronological progression: from Cimarrón and Maroon to Seminole</h3>
        <div className="table-wrapper">
          <table className="monuments-table">
            <thead>
              <tr>
                <th>Date(s)</th>
                <th>Location</th>
                <th>Word / Form</th>
                <th>Dialect & meaning shift</th>
              </tr>
            </thead>
            <tbody>
              {ETYMOLOGY_ROWS.map((row) => {
                const blob = `${row.dates} ${row.location} ${row.form} ${row.shift}`;
                return (
                  <tr key={row.form} hidden={!showEtymologyRow(blob)}>
                    <td>{row.dates}</td>
                    <td>{row.location}</td>
                    <td>{row.form}</td>
                    <td>{row.shift}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        id="british-map-timeline"
        title="1763–1775 Map & Treaty Timeline"
        hidden={!visible("british-map-timeline")}
      >
        <p>
          British East Florida’s first generation of records fixed both a boundary and a name. Choose a
          stop below. The route runs from St. Augustine to Fort Picolata, then inland to Cuscowilla on the
          Alachua savanna and Talahasochte on the Suwannee. <Cite n={[3, 4]} />
        </p>
        <div className="map-timeline-grid">
          <div className="route-board" role="list">
            {TREATY_STOPS.map((stop, index) => (
              <button
                key={stop.term}
                type="button"
                role="listitem"
                className={index === treatyIndex ? "route-stop is-active" : "route-stop"}
                aria-pressed={index === treatyIndex}
                onClick={() => onTreaty(index)}
              >
                <span className="route-index">{index + 1}</span>
                <span>
                  <strong>{stop.location}</strong>
                  <em>{stop.year}</em>
                </span>
              </button>
            ))}
          </div>
          <div className="treaty-detail">
            <ol className="treaty-list">
              {TREATY_STOPS.map((stop, index) => (
                <li key={stop.term}>
                  <button
                    type="button"
                    className={index === treatyIndex ? "treaty-step is-active" : "treaty-step"}
                    onClick={() => onTreaty(index)}
                  >
                    <span>{stop.year}</span>
                    <strong>{stop.term}</strong>
                  </button>
                </li>
              ))}
            </ol>
            <p className="map-caption" id="mapFocusCaption">
              {TREATY_STOPS[treatyIndex]?.caption}
            </p>
          </div>
        </div>
      </Section>

      <Section id="culture" title="Culture" hidden={!visible("culture")}>
        <p>
          Seminole towns kept Muskogean kinship: clans passed through the mother, and clan law governed
          marriage, hospitality, and justice. Ceremonial life centered on the busk, or Green Corn
          ceremony, when towns renewed the fire, forgave certain offenses, and began the agricultural
          year. <Cite n={[3, 17]} />
        </p>
        <p>
          In Florida, families built chickees — open, palmetto-thatched houses raised for air and flood —
          and later turned hand-crank sewing machines into the bright patchwork clothing now identified
          with the nation. The emblem on this page uses the four colors carried in that patchwork: black
          (west), red (north), yellow (east), and white (south). Cattle, corn, and hunting remained the
          economic base from the Alachua towns into the Everglades camps. <Cite n={[3, 4]} />
        </p>
      </Section>

      <Section id="history" title="History" hidden={!visible("history")}>
        <p>
          Seminole history is a story of separation, alliance, and refusal. Creek-speaking and
          Hitchiti-speaking towns, joined by free Black communities, made a new nation in Florida and
          then survived removal, civil war, and allotment as several sovereign governments. <Cite n={[4, 17]} />
        </p>
      </Section>

      <Section id="origins" title="Origins, pre-contact nations, and early colonial wars (1500s–1700s)" level={3} hidden={!visible("origins")}>
        <p>
          The Seminole nation took shape in the eighteenth century. The land it entered was not empty.
          Florida’s older nations had already fought Spain for two centuries. <Cite n={[5, 17]} />
        </p>
      </Section>

      <Section id="precontact" title="Pre-contact Indigenous populations" level={4} hidden={!visible("precontact")}>
        <p>
          Before Europeans arrived in the early sixteenth century, Florida supported dense, complex
          Indigenous societies across the peninsula. University of Florida archaeologist Jerald T. Milanich
          estimates that about 350,000 Indigenous people lived in Florida at the time of initial Spanish
          contact in 1513. Historical demographer Henry F. Dobyns estimated pre-epidemic populations
          above 700,000. <Cite n={[5, 6, 7]} />
        </p>
        <p>
          Major nations included the Timucua in northeast and north-central Florida (between 200,000 and
          300,000 people across roughly thirty chiefdoms), the Apalachee in the Tallahassee hills (50,000
          to 60,000), the Calusa dominating southwest Florida from Tampa Bay to Marco Island (20,000 to
          50,000), and the Tequesta, Ais, Jaega, and Mayaimi along the Atlantic coast and Lake Okeechobee.{" "}
          <Cite n={[8, 9]} />
        </p>
      </Section>

      <Section
        id="spanish-accounts"
        title="Sixteenth-century Spanish accounts and early Afro-Indigenous contact"
        level={4}
        hidden={!visible("spanish-accounts")}
      >
        <p>
          Eyewitness chronicles from sixteenth-century Spanish and French expeditions — including the
          narratives of the Gentleman of Elvas (1557), Rodrigo Rangel, Garcilaso de la Vega (1605), and
          René Goulaine de Laudonnière (1564) — often described the Indigenous peoples of Florida as tall,
          muscular, and dark-complexioned. <Cite n={10} />
        </p>
        <p>
          Those expeditions also brought the earliest documented people of African descent to Florida,
          several of whom entered Indigenous communities. North African explorer Estevanico landed at
          Tampa Bay with Pánfilo de Narváez in April 1528.{" "}
          <Cite n={11} /> During Hernando de Soto’s 1539–1540 march, enslaved and free Africans with the
          expedition — including men recorded as Gómez, Johan Biscayan, and Robles — escaped or remained
          in Native towns across the Southeast. <Cite n={12} />
        </p>
      </Section>

      <Section
        id="colonial-wars"
        title="Indigenous resistance and colonial wars (1513–1708)"
        level={4}
        hidden={!visible("colonial-wars")}
      >
        <p>
          Florida’s Indigenous nations resisted European invasion through the sixteenth and seventeenth
          centuries. <Cite n={5} /> In May and June 1513, Calusa fleets of war canoes turned back Juan
          Ponce de León near Charlotte Harbor. In June 1521 Calusa warriors defeated his colonizing force
          and inflicted the arrow wound that killed him in Cuba. <Cite n={11} /> In April 1528, Pánfilo de
          Narváez invaded near Tampa Bay with 400 men and suffered continuous ambushes by Timucua and
          Apalachee archers near present-day Tallahassee until the expedition collapsed. <Cite n={13} />
        </p>
        <p>
          On May 30, 1539, Hernando de Soto landed near Tampa Bay with more than 600 soldiers. His column
          fought Timucua chiefdoms — including the September 15, 1539 battle at Napituca against Chief
          Vitachuco — before seizing the Apalachee capital of Anhaica, in present-day Tallahassee, on
          October 6, 1539. <Cite n={14} /> Apalachee guerrilla attacks continued through the winter
          encampment until de Soto marched north on March 3, 1540. <Cite n={12} />
        </p>
        <p>
          After the founding of St. Augustine in 1565 and Pensacola in 1698, Spanish mission expansion set
          off major uprisings, notably the eight-month Timucua Rebellion of February 1656 led by Chief
          Lucas Menéndez. <Cite n={15} />
        </p>
      </Section>

      <Section
        id="ethnogenesis"
        title="Eighteenth-century migrations and ethnogenesis of the Seminole"
        level={4}
        hidden={!visible("ethnogenesis")}
      >
        <p>
          Eurasian infectious diseases — smallpox, measles, and influenza — together with warfare sharply
          reduced Florida’s original nations over two centuries. <Cite n={5} /> Between 1702 and 1708,
          during Queen Anne’s War, South Carolina governor James Moore and allied Creek raiders invaded
          northern Florida, destroyed the Apalachee mission towns at Ayubale and San Luis in 1704, and
          enslaved or displaced thousands of survivors. <Cite n={16} /> When Spain ceded Florida to Great
          Britain in 1763 after the French and Indian War, remaining mission survivors left for Cuba or
          joined incoming groups. <Cite n={4} />
        </p>
        <p>
          Through the early and middle eighteenth century, waves of Muscogee (Lower Creek) towns —
          including Hitchiti-speaking groups ancestral to the Miccosukee — along with Yuchi, Yamasee
          refugees from the 1715 Yamasee War, and bands of Choctaw and Chickasaw moved into northern and
          central Florida to escape British encroachment and Upper Creek dominance. <Cite n={3} /> Joined
          by self-emancipated Africans fleeing slavery in South Carolina and Georgia, who built
          independent towns beside them, these groups formed a distinct political identity known as the
          Seminole, from the Muscogee word <em>simano-li</em>, “wild” or “separatist.” <Cite n={17} />
        </p>
        <p>
          Earlier twentieth-century anthropologists such as John R. Swanton suggested that the Seminole
          directly absorbed surviving Calusa bands in southwest Florida. Modern archaeological and
          archival scholarship finds limited documentary evidence for large-scale Calusa absorption after
          1763. <Cite n={8} />
        </p>
      </Section>

      <Section id="1700s-1800s" title="1700s to early 1800s" level={3} hidden={!visible("1700s-1800s")}>
        <p>
          By the late eighteenth century the Alachua towns, associated with Cowkeeper and later Payne,
          ran large cattle herds on the savanna west of the St. Johns. That prosperity drew raids from
          Georgia. Paynes Town was attacked by Georgia militia in 1812 and again in 1813. <Cite n={[4, 45]} />
        </p>
        <p>
          During the War of 1812, British agents armed a community of Seminoles and free Black people at
          Prospect Bluff on the Apalachicola, remembered as the Negro Fort. American forces destroyed the
          fort in 1816. Andrew Jackson’s campaign of 1817–1818, called the First Seminole War, pushed
          Spain toward the Adams–Onís Treaty. Spain ceded Florida, and the United States took formal
          possession in 1821. The Treaty of Moultrie Creek, signed September 18, 1823 near St. Augustine,
          then confined Seminole towns to a central reservation and promised annuities — promises settlers
          immediately pressed to undo. <Cite n={[4, 18]} />
        </p>
      </Section>

      <Section id="seminole-wars" title="Seminole Wars" level={3} hidden={!visible("seminole-wars")}>
        <p>
          The three Seminole Wars were not isolated episodes. They were stages of a federal campaign to
          seize land and reenslave or remove Black Seminole communities. Estimates below distinguish
          documented losses from imprecise totals: both camps often reported only combatants, while
          civilian deaths, disease, imprisonment, starvation, and removal were omitted.
          <Cite n={[4, 18, 21, 45]} />
        </p>
      </Section>

      <Section id="first-seminole-war" title="First Seminole War (1817–1818)" level={4} hidden={!visible("first-seminole-war")}>
        <p>
          The fighting ranged from the Apalachicola frontier into Spanish Florida. After the U.S.
          destruction of Prospect Bluff in 1816, clashes at Fowltown and along the Apalachicola River
          preceded Andrew Jackson’s 1818 advance from the Georgia border toward Mikasuki towns near Lake
          Miccosukee and Seminole settlements on the Suwannee River. Jackson’s force included U.S.
          regulars, Georgia and Tennessee militia, Lower Creek allies, and Indigenous scouts; Seminole,
          Mikasuki, Red Stick Creek, and Black Seminole communities resisted the invasion. Spain did not
          provide effective military support.{" "}
          <a href="https://ftking.org/the-three-seminole-wars/" target="_blank" rel="noopener noreferrer">
            Fort King National Historic Landmark, “The Three Seminole Wars”
          </a>
          <Cite n={[4, 18, 45]} />
        </p>
        <div className="table-wrapper">
          <table className="monuments-table">
            <thead><tr><th>Date / location</th><th>Forces</th><th>Estimated deaths</th><th>Outcome</th></tr></thead>
            <tbody>
              <tr><td>July 27, 1816 — Prospect Bluff / Negro Fort, Apalachicola River</td><td>About 150–300 U.S. troops and gunboats; about 300–600 Black Seminole, Maroon, and Indigenous defenders.</td><td>Defenders: roughly 270 killed or missing; U.S.: fewer than 10 wounded or killed.</td><td>U.S. gunfire detonated the fort’s powder magazine; the community was destroyed and survivors dispersed.</td></tr>
              <tr><td>November 21–23, 1817 — Fowltown, southwest Georgia</td><td>U.S. regular detachment of roughly 40–50 men; Fowltown warriors and allied families.</td><td>Several Seminoles and several U.S. soldiers killed; exact totals unknown.</td><td>U.S. attack began open war and Jackson used it to justify invasion.</td></tr>
              <tr><td>November 30, 1817 — Scott family / Scott’s Massacre, Withlacoochee River</td><td>About 40–50 U.S. soldiers and settlers; an estimated 200–300 Seminole and Black Seminole fighters.</td><td>At least 34 U.S. soldiers and 7 civilians killed; Native losses estimated at several dozen but not reliably recorded.</td><td>Native victory; the ambush hardened federal policy toward removal and invasion.</td></tr>
              <tr><td>March 1818 — Fort Scott, Suwannee/Bowlegs towns, and Mikasuki villages</td><td>Jackson led roughly 800–1,000 U.S. and allied troops; towns defended by Seminole, Black Seminole, and allied Creek fighters.</td><td>Exact tolls are incomplete; survivors and townsmen suffered more through destruction and enslavement than battlefield reports.</td><td>U.S. victory destroyed towns and led to seizure of Spanish posts and the Adams–Onís negotiations.</td></tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="second-seminole-war" title="Second Seminole War (1835–1842)" level={4} hidden={!visible("second-seminole-war")}>
        <p>
          This was the longest and costliest Seminole conflict. The U.S. campaign began around Fort King
          (present-day Ocala) and the Fort King Road, where the Dade column was ambushed near present-day
          Bushnell. Fighting then spread across the Withlacoochee River and Wahoo Swamp, south to Lake
          Okeechobee and the Loxahatchee River, and later to settlements along the Caloosahatchee and the
          Florida Keys. These widely separated battles reflected Seminole bands’ use of swamps, hammocks,
          and dispersed camps to resist forced removal under the Treaty of Payne’s Landing. Osceola,
          Micanopy, Abiaka, Coacoochee, Alligator, and Billy Bowlegs led at different stages.{" "}
          <a href="https://ftking.org/the-three-seminole-wars/" target="_blank" rel="noopener noreferrer">
            Fort King National Historic Landmark, “The Three Seminole Wars”
          </a>{" "}
          <Cite n={[4, 21, 42]} />
        </p>
        <div className="table-wrapper">
          <table className="monuments-table">
            <thead><tr><th>Date / location</th><th>Forces</th><th>Estimated deaths</th><th>Outcome</th></tr></thead>
            <tbody>
              <tr><td>December 28, 1835 — Dade Battlefield, Fort King Road</td><td>Seminole and Black Seminole force estimated at 180–300; U.S. column of 110 led by Major Francis Dade.</td><td>104 U.S. soldiers killed and 2–3 wounded escaped; Native losses unknown but probably low.</td><td>Decisive Seminole-Black Seminole victory and immediate expansion of the war.</td></tr>
              <tr><td>December 28, 1835 — Fort King, Ocala</td><td>Osceola’s party, perhaps 6–10 fighters; Indian Agent Wiley Thompson and a small guard.</td><td>Thompson and an aide killed; no reliable Native loss count.</td><td>Assassination of the removal agent ended hopes of a quick negotiated surrender.</td></tr>
              <tr><td>February 27, 1836 — Camp Izard / Withlacoochee River</td><td>Several hundred Seminole and Black Seminole fighters; U.S. and volunteer troops under General Duncan Clinch and later relief forces.</td><td>U.S.: at least 3 killed and 47 wounded; Native deaths unknown.</td><td>Defensive Native success; siege lifted after several days.</td></tr>
              <tr><td>December 25, 1837 — Lake Okeechobee</td><td>About 400–700 U.S. troops under Zachary Taylor; roughly 380–420 Seminole, Black Seminole, and Miccosukee fighters led by Alligator and other chiefs.</td><td>U.S.: 26 killed and 112 wounded; Native losses estimated around 11 killed and 14 wounded, though exact figures remain disputed.</td><td>Tactical U.S. advance, but no campaign-ending surrender; Seminoles remained in the Everglades.</td></tr>
              <tr><td>January 24, 1838 — Loxahatchee River / Jupiter Inlet</td><td>Few hundred Seminole and Black Seminole fighters; U.S. forces under General Thomas Jesup.</td><td>U.S.: 7–38 losses reported by different accounts; Native deaths unknown.</td><td>U.S. victory in one phase but the larger war continued.</td></tr>
              <tr><td>1837–1842 — Everglades, forts, and removal routes</td><td>Army strength eventually reached several thousand; Native force was usually dispersed and much smaller.</td><td>U.S. losses from battle and disease numbered thousands; Seminole deaths and forced removals are not fully recorded.</td><td>No general surrender. The Army claimed an end to organized war in 1842 after removal and attrition.</td></tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="third-seminole-war" title="Third Seminole War (1855–1858)" level={4} hidden={!visible("third-seminole-war")}>
        <p>
          Also called the Billy Bowlegs War, this conflict began when U.S. surveyors entered Seminole
          land in the Big Cypress region of southwest Florida and damaged Bowlegs’s crops. Most action
          took the form of raids, patrols, and expeditions through Big Cypress and nearby settlements,
          rather than large set-piece battles; fighting also reached the Manatee River and the area near
          Fort Meade. Billy Bowlegs, Sam Jones (Abiaka), and smaller bands resisted, while federal and
          Florida forces used military pressure and removal payments to induce departures. In 1858
          Bowlegs’s party left from the Tampa area, but other Seminoles remained in Florida and did not
          surrender.{" "}
          <a href="https://ftking.org/the-three-seminole-wars/" target="_blank" rel="noopener noreferrer">
            Fort King National Historic Landmark, “The Three Seminole Wars”
          </a>{" "}
          <Cite n={[4, 45]} />
        </p>
        <div className="table-wrapper">
          <table className="monuments-table">
            <thead><tr><th>Date / location</th><th>Forces</th><th>Estimated deaths</th><th>Outcome</th></tr></thead>
            <tbody>
              <tr><td>December 20, 1855 — Billy Bowlegs’ village / near Charlotte Harbor</td><td>About 20–25 U.S. surveyors and troops; Seminole fighters led by Billy Bowlegs.</td><td>Several surveyors killed or wounded; Native loss unknown.</td><td>Seminole attack on the survey party opened the war.</td></tr>
              <tr><td>1855–1857 — Big Cypress, Peace River, Caloosahatchee, and Everglades</td><td>U.S. Army and Florida militia companies numbered several hundred to a few thousand seasonally; Seminole war parties were usually small bands.</td><td>Official U.S. battlefield losses were limited, but disease and expedition deaths were significant; Native civilian losses and captures went uncounted.</td><td>U.S. forces destroyed camps and supplies; Seminoles retreated to remote wetlands.</td></tr>
              <tr><td>May–May 1858 — negotiations and removal at Fort Myers / Tampa</td><td>Billy Bowlegs, his family, and bands; U.S. commissioners and Army escorts.</td><td>No major battle death toll; families were separated and removed through coercive payments and promises.</td><td>Billy Bowlegs accepted removal; fewer than 300–400 Seminole people remained in Florida as an unconquered population.</td></tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="black-seminoles" title="Black Seminoles & John Horse" level={3} hidden={!visible("black-seminoles")}>
        <figure className="section-archive-photo">
          <a
            href="https://a.co/d/00VNjob5"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open A Man Called Horse on Amazon"
          >
            <img
              src={`${import.meta.env.BASE_URL}a-man-called-horse.jpg`}
              alt="Book cover of A Man Called Horse: John Horse and the Black Seminole Underground Railroad"
            />
          </a>
          <figcaption>
            Glennette Tilley Turner, <em>A Man Called Horse: John Horse and the Black Seminole Underground
            Railroad</em>. Source:{" "}
            <a href="https://a.co/d/00VNjob5" target="_blank" rel="noopener noreferrer">
              Amazon
            </a>
          </figcaption>
        </figure>
        <p>
          A common myth in American history is that every Black person in the South was enslaved. Many
          Black Seminoles were free people. They lived in their own towns, raised cattle, farmed, carried
          arms, and sat in councils with Indigenous Seminoles. Interpreters such as Abraham and military
          leaders such as John Horse (Juan Caballo) were political actors, not background figures.{" "}
          <Cite n={18} />
        </p>
        <p>
          Their freedom was one reason planters in Georgia and the Carolinas demanded war. Slave-catchers
          treated Black Seminole towns as stolen property. Seminole leaders repeatedly made alliances and
          kinship with those towns a condition of any peace. When removal came, many Black Seminoles were
          re-enslaved or claimed by Creek slaveholders in Indian Territory despite earlier promises.{" "}
          <Cite n={[18, 36]} />
        </p>
      </Section>

      <Section
        id="mexico-bahamas"
        title="Black Seminoles in Mexico & the Bahamas"
        level={3}
        hidden={!visible("mexico-bahamas")}
      >
        <p>
          To protect their freedom from U.S. slave catchers and Creek raids, John Horse and Seminole chief
          Coacoochee led hundreds of Seminoles and Black Seminoles out of Indian Territory, across Texas,
          and into Coahuila, Mexico, in 1849–1850. <Cite n={[18, 19]} /> Mexico initially granted land at
          El Moral and later authorized Nacimiento de los Negros, near Múzquiz, in exchange for military
          service against Comanche and Apache raiders and other cross-border attacks. <Cite n={19} />
        </p>
        <p>
          Nacimiento became a bilingual community of Black Seminole families, Indigenous Seminoles, and
          Mexican neighbors. Families kept Muskogean kinship terms and traditions, practiced cattle
          raising and farming, and later developed <em>Afro-Seminole Creole</em>, an English-lexifier
          creole with Muskogean and African influences. Its scouts followed Mexico’s border missions, then
          many crossed into Texas after the U.S. Army recruited their tracking and cavalry experience.
          <Cite n={[18, 20, 27]} />
        </p>
        <p>
          Free Black Seminole families also reached Andros Island in the Bahamas. Red Bays, on Andros,
          remembers a community formed by people who arrived from Florida and became known locally as
          Black Seminoles or Seminole Maroons. Residents sustained fishing, sponge and shell crafts,
          bush medicine, kinship, and oral history across the island network. Their exact origin dates,
          routes, and population are debated, but Red Bays demonstrates that Florida freedom migration
          continued beyond the U.S. and Mexican borders. <Cite n={[18, 20]} />
        </p>
      </Section>

      <Section
        id="negro-indian-scouts"
        title="Negro Indian Scouts: history, sources, and military record"
        level={3}
        hidden={!visible("negro-indian-scouts")}
      >
        <p>
          In 1870–1874, the U.S. Army recruited men from Nacimiento and nearby Black Seminole families
          into the Seminole-Negro Indian Scout detachment. The unit was stationed principally at Fort
          Duncan near Eagle Pass and Fort Clark near Brackettville, Texas. It guarded remote border posts,
          tracked raiding parties, carried dispatches, and served in campaigns across Texas and northern
          Mexico. <Cite n={[20, 27, 28]} />
        </p>
        <p>
          Four scouts — Sergeant <strong>Isaac Payne</strong>, Trumpeter <strong>Adam Paine</strong>,
          Sergeant <strong>Pompey Factor</strong>, and Private <strong>John Ward</strong> — received the
          Medal of Honor for actions in 1874–1875. The detachment operated under white officers,
          segregated pay and supply systems, and the constant threat that Texas slave and racial laws
          could place them outside the freedom they had defended. It was one of the few U.S. units made
          predominantly of Black Seminoles and served under the names Seminole Negro Indian Scouts and
          Seminole-Negro Indian Scouts. <Cite n={[27, 28]} />
        </p>
        <h4>Library and archive sources</h4>
        <ul className="link-stack">
          <li><strong>Porter, Kenneth W.</strong> <em>The Black Seminoles: History of a Freedom-Seeking People.</em> Revised and edited by Alcione M. Amos and Thomas S. Senter, University Press of Florida, 1996.</li>
          <li><strong>Mulroy, Kevin.</strong> <em>The Seminole Freedmen: A History.</em> University of Oklahoma Press, 2007.</li>
          <li><strong>Keller, William F.</strong> <em>The Nation's Tortured Body: The Seminole-Negro Indian Scouts and the War in Texas.</em> University of Texas Press and military-history collections document Texas border service.</li>
          <li><strong>Oklahoma Historical Society.</strong> Dawes and military records relating to Black Seminole enlistment and Indian Territory residence.</li>
          <li><strong>National Archives.</strong> <Ext href="https://catalog.archives.gov/search?q=Seminole-Negro%20Indian%20Scouts">Seminole-Negro Indian Scout service records</Ext> and muster rolls.</li>
          <li><strong>Internet Archive.</strong> <Ext href="https://archive.org/search?query=%22Seminole-Negro%20Indian%20Scouts%22">Searchable books and period reports</Ext>; compare editions and Army compilation claims before citation.</li>
          <li><strong>Texas State Historical Association.</strong> <Ext href="https://www.tshaonline.org/handbook/entries/black-seminole-scouts">Black Seminole Scouts</Ext>, including Fort Duncan and Fort Clark deployment.</li>
          <li><strong>National Park Service.</strong> <Ext href="https://www.nps.gov/articles/000/black-seminole-indian-scouts.htm">Black Seminole Indian Scouts</Ext>, campaign and Medal of Honor context.</li>
        </ul>
      </Section>

      <Section
        id="civil-war"
        title="American Civil War, Mexico exodus, and Reconstruction (1849–1914)"
        hidden={!visible("civil-war")}
      >
        <p>
          The Civil War did not pull the Florida Seminole into either national government. In Indian
          Territory it split the Seminole Nation, sent loyalists into the Union Indian Home Guard, and
          gave Washington an excuse to rewrite the nation’s treaties. <Cite n={[4, 22]} />
        </p>
      </Section>

      <Section
        id="florida-neutrality"
        title="Florida neutrality and unconquered sovereignty"
        level={3}
        hidden={!visible("florida-neutrality")}
      >
        <p>
          During the American Civil War, the unconquered Seminole communities in the Everglades and Big
          Cypress Swamp stayed independent of both Confederate and Union governance. <Cite n={4} /> Florida’s
          Confederate government created a Committee on Indian Affairs in 1862 and recruited a small militia
          company under Andrew McBride in July 1864. Confederate authorities never delivered the supplies
          they promised, and the Florida Seminoles remained largely neutral. <Cite n={21} />
        </p>
      </Section>

      <Section
        id="indian-territory"
        title="Division of the Five Civilized Tribes and Union service in Indian Territory"
        level={3}
        hidden={!visible("indian-territory")}
      >
        <p>
          In Indian Territory, now Oklahoma, the Civil War fractured the Five Civilized Tribes — Cherokee,
          Chickasaw, Choctaw, Muscogee (Creek), and Seminole — over slavery, sovereignty, and treaty
          obligations to the United States. <Cite n={22} /> On August 1, 1861, Confederate commissioner
          Albert Pike signed a treaty of alliance with a minority Seminole faction led by John Jumper.{" "}
          <Cite n={23} />
        </p>
        <p>
          Principal Chief John Chupco and the majority of the Seminole Nation, with allied Black Seminoles
          and Muscogee traditionalists led by Opothleyahola, rejected the Confederacy. <Cite n={36} /> In
          November and December 1861, Confederate forces attacked these Union loyalists during their winter
          exodus toward Kansas at Round Mountain (November 19), Chusto-Talasah (December 9), and
          Chustenahlah (December 26). <Cite n={24} />
        </p>
        <p>
          Survivors regrouped at LeRoy and Neosho Falls in southern Kansas. Seminole and Black Seminole men
          enlisted in the 1st Indian Home Guard Regiment on May 22, 1862. <Cite n={25} /> Black Seminoles
          fought as infantry and as bilingual interpreters at Prairie Grove, Arkansas (December 7, 1862),
          and Honey Springs in Indian Territory (July 17, 1863). <Cite n={26} /> Billy Bowlegs (Sonuk
          Mikko) and Halleck Tustenuggee also aligned with the Union. <Cite n={18} />
        </p>
      </Section>

      <Section
        id="mexico-scouts"
        title="Exodus to Mexico and the Black Seminole Scouts"
        level={3}
        hidden={!visible("mexico-scouts")}
      >
        <p>
          After the Civil War the United States sought the tracking knowledge of the Coahuila community.
          On July 4, 1870, Black Seminoles from Mexico crossed the Rio Grande and were enlisted on August
          16, 1870, at Fort Duncan near Eagle Pass, Texas, as the Seminole-Negro Indian Scouts.{" "}
          <Cite n={20} />
        </p>
        <p>
          The detachment moved to Fort Clark near Brackettville in July 1872 under Lieutenant John Lapham
          Bullis. It fought in twenty-six campaigns across West Texas without a single scout killed in
          action. <Cite n={27} /> Four scouts — Adam Paine, Pompey Factor, Isaac Payne, and John Ward —
          received the Medal of Honor. <Cite n={28} /> John Horse’s grandson, John Jefferson (1876–1954),
          served with the scouts at Fort Clark and later as a musician in the Buffalo Soldier regiments
          before the detachment was disbanded on September 30, 1914. <Cite n={[18, 29]} />
        </p>
      </Section>

      <Section id="treaty-1866" title="The 1866 Reconstruction Treaty" level={3} hidden={!visible("treaty-1866")}>
        <p>
          Although most Seminoles had fought for the Union, U.S. officials used the 1861 Confederate treaty
          signed by Jumper’s faction to set aside earlier agreements. At Washington they imposed the treaty
          of March 21, 1866, ratified July 19, 1866. <Cite n={30} />
        </p>
        <p>
          The Seminole Nation was forced to cede its entire 2,169,080-acre reservation at fifteen cents an
          acre and to buy a 200,000-acre tract from the Creek Nation at fifty cents an acre, while granting
          railroad rights-of-way. <Cite n={31} /> Article II abolished slavery and affirmed that people of
          African descent among the Seminole, known as <em>Estelusti</em>, and their descendants held full
          and equal rights as citizens of the Seminole Nation. <Cite n={32} />
        </p>
      </Section>

      <Section
        id="post-war-20th"
        title="Post-Seminole Wars, enrollment policies, and the 20th century"
        level={3}
        hidden={!visible("post-war-20th")}
      >
        <p>
          After 1858 the Florida communities and the Seminole Nation in Indian Territory faced different
          federal systems: one of neglect and drainage in the Everglades, the other of allotment rolls
          that split citizens by the government’s racial categories. <Cite n={[4, 36]} />
        </p>
      </Section>

      <Section
        id="florida-survival"
        title="Florida survival, land drainage, and federal recognition"
        level={4}
        hidden={!visible("florida-survival")}
      >
        <p>
          During Reconstruction, the 1868 Florida Constitution set aside one seat in the state House and
          one in the Senate for the Seminole people. Seminoles never filled those seats and declined to
          join state government. <Cite n={4} /> After white Democrats regained the legislature, they
          removed the provision from the 1885 Florida Constitution. <Cite n={3} /> Through the late
          nineteenth and early twentieth centuries, Seminoles in the Everglades kept an independent trade
          in alligator hides, bird plumes, and pelts at posts in Miami, Fort Lauderdale, and Everglades
          City. <Cite n={17} />
        </p>
        <p>
          Beginning in 1906, Governor Napoleon B. Broward started large drainage works to turn the
          Everglades into farms and towns. <Cite n={4} /> Wildlife laws against the plume trade, and the
          market break of World War I, cut the hunting economy further. <Cite n={3} /> In the 1930s the
          federal government set aside trust land at Big Cypress, Brighton, and Dania (later Hollywood).
          Many families still lived in Everglades camps into the 1940s. <Cite n={17} /> During World War
          II, about sixty-five Seminole men first moved deeper into the Everglades rather than register
          for the draft. Agents at the Dania agency eventually persuaded most to register. <Cite n={4} />
        </p>
        <p>
          After the war, reservation communities wrote a constitution and received federal recognition on
          August 21, 1957, as the Seminole Tribe of Florida. <Cite n={33} /> Traditionalist families along
          the Tamiami Trail kept a separate government and were recognized on January 11, 1962, as the
          Miccosukee Tribe of Indians of Florida. <Cite n={[33, 34]} />
        </p>
      </Section>

      <Section
        id="dawes-rolls"
        title="The Dawes Rolls, fraudulent claimants, and racial reclassification"
        level={4}
        hidden={!visible("dawes-rolls")}
      >
        <p>
          Florida Seminoles stayed outside allotment. The Seminole Nation of Oklahoma and the other Five
          Civilized Tribes were subjected to the Dawes Act of February 8, 1887, and the Curtis Act of June
          28, 1898. <Cite n={35} /> Between 1898 and 1906 the Dawes Commission compiled final citizenship
          rolls at Muskogee and Wewoka, dividing people into “Seminoles by Blood” and “Seminole Freedmen”
          by federal blood-quantum rules rather than clan and kinship. <Cite n={[36, 37]} />
        </p>
        <p>
          Historians and federal investigators documented widespread corruption in enrollment and in the
          years after allotment. <Cite n={38} /> Non-Native speculators and fraudulent claimants — called
          “Five-Dollar Indians” for the bribes paid to officials, attorneys, and witness brokers — filed
          false affidavits to get on the rolls and obtain restricted land. <Cite n={[35, 39]} /> At the
          same time, census takers and Jim Crow statutes reclassified Indigenous people with African
          ancestry as “Negro” or “Colored,” stripping a legal Indigenous status. <Cite n={40} /> In
          Virginia, registrar Walter Plecker enforced the Racial Integrity Act of March 20, 1924, by
          altering birth, marriage, and death certificates so Indigenous residents were recorded as
          “Colored.” Similar laws across the South erased Indigenous identity on public records.{" "}
          <Cite n={41} />
        </p>
      </Section>

      <Section
        id="land-claims-gaming"
        title="Land claims settlement and tribal gaming"
        level={4}
        hidden={!visible("land-claims-gaming")}
      >
        <p>
          Beginning in 1950, the Seminole Tribe of Florida and the Seminole Nation of Oklahoma filed
          consolidated claims before the Indian Claims Commission for millions of acres taken in Florida
          in the nineteenth century. <Cite n={4} /> In 1976 the federal government awarded a 16-million-dollar
          judgment. Talks over dividing the trust fund among the Oklahoma Seminoles, the Seminole Tribe of
          Florida, and independent Florida traditionalists continued until 1990. <Cite n={3} />
        </p>
        <p>
          In 1979, under Chairman Howard Tommie, the Seminole Tribe of Florida opened a high-stakes bingo
          hall on the Hollywood Reservation. Court fights culminating in <em>California v. Cabazon Band of
          Mission Indians</em> (1987) and the Indian Gaming Regulatory Act of October 17, 1988, established
          the modern framework for tribal gaming in the United States. <Cite n={[17, 33]} />
        </p>
      </Section>

      <Section id="political-org" title="Political and social organization" hidden={!visible("political-org")}>
        <p>
          Historic Seminole politics was a town system. Each <em>itálwa</em> had its mikko and subordinate
          leaders, while clan elders — especially clan mothers — controlled kinship decisions the town
          council could not override. Bands such as the Alachua and the Mikasuki cooperated in war without
          becoming a single monarchy. <Cite n={3} />
        </p>
        <p>
          The 1957 Seminole Tribe of Florida constitution, written under the Council Oak at Hollywood
          during the termination era, created a tribal council and a board of directors with
          representatives from each reservation. The Miccosukee kept a separate general council, recognized
          in 1962. The Seminole Nation of Oklahoma governs under its own constitution from Wewoka, with
          the Freedmen citizenship confirmed in the 1866 treaty still a live legal question.{" "}
          <Cite n={[32, 33, 36]} />
        </p>
      </Section>

      <Section id="languages" title="Languages" hidden={!visible("languages")}>
        <p>
          <strong>Seminole languages.</strong> Maskókî, or Muscogee / Creek, is spoken among Oklahoma
          Seminoles and some Florida families. Mikasuki, a Hitchiti language, is the heritage language of
          the Miccosukee Tribe and many Florida Seminole ceremonial families.
        </p>
        <p>
          <strong>Black Seminole languages.</strong> <em>Afro-Seminole Creole</em>, an English-lexifier
          creole with Muskogean and African influences, survived among descendants in Texas, Oklahoma,
          Mexico, and the Bahamas. It is distinct from Gullah but historically and linguistically related
          in the broader English-Atlantic creole world.
        </p>
        <p>
          <strong>Seminole Freedmen languages.</strong> Oklahoma Freedmen families historically spoke
          Muskogean Maskókî and, among Black Seminole communities, Afro-Seminole Creole or English.
          English became the principal language of courts, schools, and allotment administration.
        </p>
        <p>
          <strong>Caribbean maroon languages.</strong> Maroon communities in Jamaica, Hispaniola, Cuba,
          Suriname, Saint-Domingue, and nearby islands spoke many Indigenous and African-influenced
          languages, including Jamaican Maroon language / Maroon Creole, Antillean Creoles, Saramaccan,
          Ndyuka, and island Spanish or English varieties. They were not one language or one people.
          <Cite n={[3, 17, 18, 40]} />
        </p>
      </Section>

      <Section id="ethnobotany" title="Ethnobotany" hidden={!visible("ethnobotany")}>
        <p>
          Florida camps depended on plants of the wetlands. Coontie (<em>Zamia integrifolia</em>) was
          processed into an edible starch for sofkee after the toxin was leached out. Saw palmetto thatch
          covered chickees. Yaupon holly (<em>Ilex vomitoria</em>) was the black drink of the busk, a
          caffeine beverage used in purification. Hunting medicines and food plants of the Everglades
          remained practical knowledge into the twentieth century, carried by camp elders rather than by
          written manuals. <Cite n={3} />
        </p>
      </Section>

      <Section id="music" title="Music" hidden={!visible("music")}>
        <p>
          Stomp-dance songs are call-and-response, led by a singer and answered by the line, with women
          keeping time in turtle-shell or can shackles. Those songs belong to the ceremonial grounds, not
          to the stage. Outside the grounds, twentieth-century families added commercial performances
          and tourist-village music. The ceremonial
          repertoire itself is not reproduced here. <Cite n={[3, 17]} />
        </p>
      </Section>

      <Section id="contemporary" title="Contemporary" hidden={!visible("contemporary")}>
        <p>
          Today three federally recognized governments carry Seminole citizenship: the Seminole Tribe of
          Florida, the Miccosukee Tribe of Indians of Florida, and the Seminole Nation of Oklahoma.
          Descendants of the Mexican and Texas freedom towns keep related histories that do not always
          appear on those rolls. <Cite n={[17, 33, 34]} />
        </p>
      </Section>

      <Section id="religion" title="Religion" level={3} hidden={!visible("religion")}>
        <p>
          Traditional religion is practiced at ceremonial grounds through the Green Corn busk, stomp
          dance, purification, medicine, clan obligations, and the authority of town and ceremonial
          leaders. Florida traditionalists and many Miccosukee families kept those grounds through the
          twentieth century and maintain them today. <strong>Christianity was never an origin religion of
          the Seminole nation.</strong>
        </p>
        <p>
          Christian churches and missions entered Seminole communities only through later colonial,
          missionary, federal-school, reservation, and modern intermarriage systems. Christian affiliation
          is associated with some modern and federal-recognized families, including people and families
          enrolled through <strong>$5 Indian</strong> or other fraudulent or administrative claimant
          systems; that association does not make Christianity Seminole origin. The Green Corn ceremony,
          ceremonial grounds, clan obligations, stomp dance, medicine practices, and town authority remain
          the Indigenous religious and social foundation. <Cite n={[3, 33]} />
        </p>
      </Section>

      <Section id="land-claims" title="Land claims" hidden={!visible("land-claims")}>
        <p>
          The 1976 Indian Claims Commission award paid money for land. It did not return the Florida
          homeland. Division of that judgment among the Seminole Nation of Oklahoma, the Seminole Tribe of
          Florida, and Florida traditionalists who were not enrolled in either government lasted until
          1990. <Cite n={[3, 4]} />
        </p>
        <h3>Seminole complaints</h3>
        <p>
          Florida Seminole complaints center on dispossession of the Everglades and northern Florida,
          forced removal, destroyed farms and towns, broken annuity and reservation promises, drainage
          of the wetlands, denial of homes and services, and an award that paid money instead of restoring
          the homeland. Oklahoma Seminoles complain that the 1866 and Dawes-era systems forced cession,
          allotment, racial partition, oil and royalty accounting disputes, and lost shared resources.
          Reparations claims include return or compensation for stolen allotments, royalty and trust
          access, restored language and records, adequate housing, health care, education, and economic
          opportunity.
        </p>
        <h3>Black Seminole and Seminole Freedman complaints</h3>
        <p>
          Black Seminoles and Seminole Freedmen complain that the United States used removal and surrender
          terms to re-enslave or claim families as property, while Creek and federal officials later
          imposed racial enrollment lists. The Dawes Rolls divided Seminole Nation citizens into
          “Seminoles by Blood” and “Seminole Freedmen,” breaking Article II of the 1866 treaty and
          allowing land, inheritance, oil, and citizenship disputes to follow race instead of kinship.
          Reparations complaints seek restored citizenship and voting rights, equal allotment and trust
          records, protection of heirs’ property, family and genealogical records, and fair housing,
          education, health, and economic benefits.
        </p>
        <p>
          The <strong>Indian Civil Rights Act of 1968</strong>, sometimes called the Indian Bill of Rights,
          brought constitutional protections into tribal-court and tribal-government proceedings. It did
          not itself grant a new national land title or reverse Jim Crow reclassification. Congressional
          housing and land programs for Native families arose through later statutes and appropriations,
          including trust-land and Indian-housing programs.
        </p>
        <p>
          Martin Luther King Jr. stated in civil-rights speeches and interviews that the nation’s promise
          of freedom, property, jobs, housing, education, and equal citizenship had not been fulfilled for
          Black Americans. The <em>I Have a Dream</em> speech describes that promise as a “bad check” and
          demands economic justice and a remedy for poverty. It does not provide a documented Seminole
          housing or land-grant proposal. King’s work and the later 1968 Indian Bill of Rights should be
          described separately: neither one granted Seminole land, and no housing or grant should be
          attributed to King without a primary transcript or interview. <Cite n={44} />
        </p>
        <p>
          Black Creek descendants have pursued reparations and federal or tribal recognition by comparing
          community continuity, land loss, enrollment exclusion, and Dawes-era racial partition with the
          Seminole Freedman fight. The cases are not identical, but both confront public schools that
          whitewashed Black Indian history, mass media that displayed only one racial or tribal image,
          false textbook accounts, and institutional identity theft. Correcting that harm requires source
          transparency, restoration of Black Indian records, and a choice for descendants to be
          recognized through kinship and community rather than a federal blood fraction.
        </p>
      </Section>

      <Section id="oklahoma-seminoles" title="Seminole Nation of Oklahoma" level={3} hidden={!visible("oklahoma-seminoles")}>
        <p>
          Removed Seminoles were resettled in Indian Territory and, after the 1866 treaty, on a smaller
          tract purchased from the Creek Nation. The Dawes Rolls later broke that estate into individual
          allotments and split the citizenship list into Seminoles by Blood and Seminole Freedmen.{" "}
          <Cite n={[30, 36, 37]} /> The nation is governed from Wewoka. Freedmen descendants continue to
          press the Article II promise of equal citizenship against later constitutional limits.{" "}
          <Cite n={[32, 36]} />
        </p>
      </Section>

      <Section
        id="florida-seminoles"
        title="Florida Seminoles & monuments"
        level={3}
        hidden={!visible("florida-seminoles")}
      >
        <p>
          Florida’s public monuments and tribal museums mark both the war against removal and the
          communities that never left. Public names also preserve the names of Seminole leaders and of
          officers who fought them, so a place name can document both Indigenous survival and conquest
          propaganda. <Cite n={45} />
        </p>
        <div className="table-wrapper">
          <table className="monuments-table">
            <thead><tr><th>Florida public place</th><th>Name / history</th></tr></thead>
            <tbody>
              <tr><td>Seminole County</td><td>County and Seminole-related regional names preserve the ethnonym rather than a formal colonial treaty.</td></tr>
              <tr><td>Seminole, Florida</td><td>Pinellas County city named for the Seminole people.</td></tr>
              <tr><td>Seminole State Forest</td><td>Public forest and recreation land in Lake County bearing the Seminole name.</td></tr>
              <tr><td>Seminole State College of Florida</td><td>Public higher-education institution in Seminole County; the name reflects the county and regional identity rather than Seminole ownership.</td></tr>
              <tr><td>Seminole County roads and parks</td><td>Public Seminole-named roads, parks, schools, and civic districts are indexed locally by county and city GIS records; they do not independently establish tribal land or sovereignty.</td></tr>
              <tr><td>Lake Seminole</td><td>Lake and public recreation area in Jackson County, named for the Seminole people.</td></tr>
              <tr><td>Lake Seminole Park</td><td>Pinellas County park on Lake Seminole, an explicitly public Seminole-named place.</td></tr>
              <tr><td>Seminole Rest</td><td>National Park Service historic site at Canaveral National Seashore in New Smyrna Beach.</td></tr>
              <tr><td>Seminole Prairie Trail and Seminole-named streets, parks, and schools</td><td>Public names appear in county and municipal inventories. They honor or use the ethnonym but do not by themselves mark Seminole title to the land.</td></tr>
              <tr><td>Fort Lauderdale and Lauderdale Lakes</td><td>Named for Major William Lauderdale, commander of a U.S. Army fort and force that fought Seminole towns during the Second Seminole War.</td></tr>
              <tr><td>Osceola County and Osceola Township / landmarks</td><td>Named for <strong>Osceola</strong>, a leader who rejected removal and was seized under a truce flag in 1837.</td></tr>
              <tr><td>Dade County / Miami-Dade County and Dade Battlefield</td><td>Named for Major Francis Dade, whose column was destroyed on December 28, 1835, at the opening of the Second Seminole War.</td></tr>
              <tr><td>Taylor County and Fort Taylor</td><td>Named for Zachary Taylor, who led U.S. forces at Lake Okeechobee and became a general and later president.</td></tr>
              <tr><td>Fort King</td><td>Named for a fort and Indian-agency post associated with Wiley Thompson and the war of removal, not for a Seminole king.</td></tr>
              <tr><td>Fort Brooke</td><td>Named for Colonel George Mercer Brooke, who established the Tampa post used in Seminole removal.</td></tr>
              <tr><td>Fort Foster</td><td>Named for Brigadier General Robert J. Foster, who served in the Second Seminole War.</td></tr>
              <tr><td>Fort Clinch</td><td>Named for General Duncan Lamont Clinch, who commanded U.S. forces at Camp Izard and in the Second Seminole War.</td></tr>
              <tr><td>Paynes Prairie and Paynes Creek</td><td>Named for Payne, a major Alachua Seminole leader; the landscape records Indigenous cattle towns as well as later war sites.</td></tr>
              <tr><td>Micanopy, Florida</td><td>Named for Micanopy, principal chief of the Alachua/Seminole towns during the Second Seminole War.</td></tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="seminole-tribe-fl" title="Seminole Tribe of Florida" level={4} hidden={!visible("seminole-tribe-fl")}>
        <p>
          The Seminole Tribe of Florida was recognized on August 21, 1957. Reservations include Hollywood,
          Big Cypress, Brighton, Fort Pierce, Tampa, and Immokalee. The tribal government funds housing,
          health care, education, cattle, citrus, and gaming enterprises, including the 2006 purchase of
          Hard Rock International. The tribe’s own history counts a growth from about two hundred people
          who stayed with Abiaka to more than five thousand tribal members. <Cite n={[17, 33]} />
        </p>
      </Section>

      <Section
        id="miccosukee-fl"
        title="Miccosukee Tribe of Indians of Florida"
        level={4}
        hidden={!visible("miccosukee-fl")}
      >
        <p>
          Miccosukee communities along the Tamiami Trail refused the 1957 constitution. Their elders sent
          the Buckskin Declaration to President Eisenhower in the termination years, stating they would
          not dissolve into the American system that policy offered. The United States recognized the
          Miccosukee Tribe of Indians of Florida on January 11, 1962. Mikasuki remains central to tribal
          life, and the reserved lands lie in the Everglades west of Miami. <Cite n={[33, 34]} />
        </p>
      </Section>

      <Section id="treaties" title="Seminole treaties broken by the United States" hidden={!visible("treaties")}>
        <p>
          For hundreds of years the economy of the Seminole people and their Black allies has been shaped
          by farming, trade, war, and resistance to land theft. In the 1700s and early 1800s, Seminoles
          and Black Seminoles built farms and cattle herds across northern and central Florida. That
          independence threatened planters who wanted the land and the capture of free Black residents.
          The conflict produced three wars and a run of broken agreements. Between 1818 and 1858 the
          United States broke at least five major treaties and land agreements. <Cite n={[4, 18]} />
        </p>
        <ol className="treaty-broken">
          <li>
            <strong>Camp Moultrie / Treaty of Moultrie Creek (September 18, 1823).</strong> It created a
            central Florida reservation and promised annuities, but settlers and federal officials
            undermined it, invaded the reserved land, and demanded removal. <Cite n={42} />
          </li>
          <li>
            <strong>Payne’s Landing (May 9, 1832).</strong> It was pressed on a small group and promised
            western land after a delegation of the signers confirmed territory. The nation never gave
            unanimous consent, and the United States used it to force removal.{" "}
            <Cite n={42} />
          </li>
          <li>
            <strong>Fort Gibson (March 28, 1833).</strong> Seven delegates selected a western tract before
            the Seminole nation had accepted the arrangement. The agreement had no valid consent from
            communities that remained in Florida.{" "}
            <Cite n={43} />
          </li>
          <li>
            <strong>Fort Dade capitulation and removal surrenders (1837–1842).</strong> Truce and surrender
            promises, including the Fort Dade agreement of March 6, 1837, were used to separate families,
            seize Black Seminoles as property, and break terms of peace. Osceola was seized under a white
            truce flag in 1837.
          </li>
          <li>
            <strong>Macomb agreement (May 1839).</strong> General William Macomb promised a southwest
            Florida peace zone, but federal policy and settlers did not keep the settlement, and
            confinement of the remaining communities continued.
          </li>
          <li>
            <strong>Fort Jupiter / Loxahatchee removal-era agreements (1838–1842).</strong> U.S. officers
            repeatedly used temporary flags of truce and surrender terms to end resistance, then
            separated Black Seminole families and shipped captives west.
          </li>
          <li>
            <strong>Treaty with the Seminole, March 21, 1866.</strong> The United States imposed a
            reconstruction treaty after the Civil War, forced cession of the Seminole reservation,
            required a second tract purchase, and compelled railroad rights-of-way. Article II promised
            equal citizenship and rights to African-descended Seminoles, but later allotment and
            constitutional limits broke the equal-citizenship promise. <Cite n={[30, 31, 32]} />
          </li>
        </ol>
        <p>
          When removal was forced in December 1835, Seminole and Black Seminole fighters struck the
          plantation economy that supplied the army. Between December 1835 and early 1836, warriors burned
          more than twenty plantations along the St. Johns, Halifax, and Matanzas rivers. On December 25,
          1835, fighters led by Coacoochee raided the Cruger and Depeyster plantation near New Smyrna,
          destroying cane fields and mills. In January 1836 parties struck Spring Garden, in present-day
          DeLeon Springs, which grew cane, cotton, rice, and indigo, and burned Bulowville on January 31,
          1836. Dunlawton near Port Orange, and Rosetta and Carrickfergus on the St. Johns, were hit in
          the same campaign. <Cite n={18} />
        </p>
        <p>
          After 1858, about three hundred Seminoles in the Everglades lived by alligator hunting, fur
          trapping, and trading plumes and hides. In Indian Territory the Dawes Commission, created in
          1893, opened rolls between 1898 and 1907 and broke shared land into private plots.{" "}
          <Cite n={37} /> Florida Seminoles avoided those rolls. Oklahoma land was divided into lists for
          citizens by blood and Seminole Freedmen. Because the rolls categorized Black Seminoles
          separately, many Freedmen families lost shared resources and spent decades in court over
          royalties, oil leases, and business rights. <Cite n={36} />
        </p>
        <p>
          In the early twentieth century Florida Seminoles entered the tourist economy as the Everglades
          were drained and railroads arrived. By the 1920s families sold patchwork, sweetgrass baskets,
          and wood carvings along the highways, and men wrestled alligators at tourist villages. In the
          mid-1930s a tribal cattle program began that grew into one of the larger beef operations in the
          state. <Cite n={4} />
        </p>
        <p>
          On August 28, 1963, during the March on Washington, Martin Luther King Jr. described the
          nation’s economic promise as a bad check and Black citizens as exiles in their own land.{" "}
          <Cite n={44} /> That broader civil-rights fight helped produce the Indian Civil Rights Act,
          sometimes called the Indian Bill of Rights, signed April 11, 1968.
        </p>
        <p>
          In 1979 the Seminole Tribe of Florida opened the first high-stakes tribal bingo hall in
          Hollywood, in Broward County, and launched a national gaming industry. In December 2006 the
          tribe bought Hard Rock International and used gaming income for cattle, citrus, health care, and
          education. <Cite n={17} />
        </p>
      </Section>

      <Section id="monuments" title="Historical Seminole locations and war monuments" level={3} hidden={!visible("monuments")}>
        <p>
          Preserved battlefields, markers, and tribal landmarks across Florida document this economic and
          military history in chronological order. <Cite n={45} />
        </p>
        <div className="table-wrapper">
          <table className="monuments-table">
            <thead>
              <tr>
                <th>Site</th>
                <th>Place</th>
                <th>What the ground records</th>
              </tr>
            </thead>
            <tbody>
              {MONUMENTS.map((row) => {
                const blob = `${row.site} ${row.place} ${row.record}`;
                const any = MONUMENTS.some((item) =>
                  rowVisible(`${item.site} ${item.place} ${item.record}`, query),
                );
                const show = !query.trim() || !any || rowVisible(blob, query);
                return (
                  <tr key={row.site} hidden={!show}>
                    <td>{row.site}</td>
                    <td>{row.place}</td>
                    <td>{row.record}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="source-detail">
          Fort Brooke is also summarized by the <Ext href="https://www.battlefields.org/learn/articles/floridas-forts">American Battlefield Trust</Ext>.
          Public-history interpretation of these sites is discussed by Murphree and by Alderson’s trail
          guide. <Cite n={[46, 47, 48]} />
        </p>
      </Section>

      <Section id="population-history" title="Population history" hidden={!visible("population-history")}>
        <p>
          Milanich’s figure of about 350,000, and Dobyns’s estimate above 700,000, describe all of
          Florida’s Indigenous people at Spanish contact — Timucua, Apalachee, Calusa, and their
          neighbors — not a Seminole census. Those nations collapsed under disease and slave raids before
          the Seminole ethnogenesis of the eighteenth century. <Cite n={[5, 6, 7]} />
        </p>
        <p>
          The Seminole towns of the early nineteenth century were a smaller coalition of migrants and
          Florida survivors, large enough to field armies and cattle herds but never a restoration of the
          contact-era population. Removal and the wars left about three hundred people in the Everglades
          after 1858. <Cite n={[4, 17]} /> The Seminole Tribe of Florida now reports more than five
          thousand enrolled members, grown from the camps that followed Abiaka. <Cite n={17} /> The
          Miccosukee Tribe and the Seminole Nation of Oklahoma keep their own citizenship rolls, and Black
          Seminole descendants in Texas, Mexico, the Bahamas, and Oklahoma are not fully captured by any
          one of those lists. <Cite n={[18, 34, 36]} />
        </p>
      </Section>

      <Section id="archival-photos" title="1800s–1910 Archival Gallery" hidden={!visible("archival-photos")}>
        <p>
          A well-known public example is the 1884 Florida
          Memory portrait of Chief Tallahassee, headman of about thirty Seminole families in Polk County
          (record RC06683). This encyclopedia links the archive instead of copying the photograph.{" "}
          <Cite n={49} />
        </p>
        <p>
          <Ext href="https://www.floridamemory.com">Open Florida Memory</Ext> to search nineteenth- and
          early twentieth-century camp, portrait, and trading-post photographs, then upload a copy here if
          your use is permitted.
        </p>
      </Section>

      <Section id="see-also" title="See also" hidden={!visible("see-also")}>
        <ul className="link-stack">
          <li><a href="#etymology">Etymology and the maroon trajectory</a></li>
          <li><a href="#black-seminoles">Black Seminoles and John Horse</a></li>
          <li><a href="#mexico-bahamas">Mexico and the Bahamas</a></li>
          <li><a href="#treaty-1866">The 1866 Reconstruction treaty</a></li>
          <li><a href="#dawes-rolls">Dawes Rolls and racial reclassification</a></li>
          <li><a href="#monuments">War monuments and historic locations</a></li>
        </ul>
      </Section>

      <Section id="notes" title="Notes" hidden={!visible("notes")}>
        <ol className="note-list">
          <li>
            Spellings in British records move from “Semiolilies” (1763) to “Siminole” (1774–1775) before
            the later English standard “Seminole.” They are stages of one word, not separate peoples.
          </li>
          <li>
            Contact-era population numbers are estimates. Milanich and Dobyns do not agree, and neither
            number is a Seminole census. Both are cited so the range stays visible.
          </li>
          <li>
            Highlighted source links leave this encyclopedia and open the book, archive, tribe, or treaty
            page named in the note.
          </li>
        </ol>
      </Section>

      <Section id="references" title="References" hidden={!visible("references")}>
        <ol className="source-list">
          {SOURCES.map((source) => (
            <li key={source.id} id={`ref-${source.id}`}>
              {source.href ? <Ext href={source.href}>{source.title}</Ext> : <strong>{source.title}</strong>}
              <span className="source-detail">{source.detail}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="further-reading" title="Further reading" hidden={!visible("further-reading")}>
        <p>Start with the university-press histories cited above, especially Covington, Weisman, Porter, Mulroy, and Mahon.</p>
        <ul className="link-stack">
          {SOURCES.filter((source) => source.kind === "press").map((source) => (
            <li key={source.id}>
              {source.href ? <Ext href={source.href}>{source.title}</Ext> : source.title}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="primary-sources" title="Primary sources" level={3} hidden={!visible("primary-sources")}>
        <ul className="link-stack">
          {SOURCES.filter((source) => source.kind === "primary" || source.kind === "archive").map((source) => (
            <li key={source.id}>
              {source.href ? <Ext href={source.href}>{source.title}</Ext> : source.title}
              <span className="source-detail">{source.detail}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="external-links" title="External links" hidden={!visible("external-links")}>
        <ul className="link-stack">
          <li><Ext href="https://www.semtribe.com/history/introduction">Seminole Tribe of Florida — History</Ext></li>
          <li><Ext href="https://www.semtribe.com/history/the-council-oak">Seminole Tribe of Florida — The Council Oak</Ext></li>
          <li><Ext href="https://www.miccosukee.com">Miccosukee Tribe of Indians of Florida</Ext></li>
          <li><Ext href="https://treaties.okstate.edu">Oklahoma State University Tribal Treaties Database</Ext></li>
          <li><Ext href="https://www.floridamemory.com">Florida Memory</Ext></li>
          <li><Ext href="https://www.nps.gov/casa/learn/historyculture/timucua.htm">National Park Service — Timucua</Ext></li>
        </ul>
      </Section>
    </>
  );
}
