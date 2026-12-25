import { ETYMOLOGY_ROWS, MONUMENTS, TREATY_STOPS } from "@/data/records";
import { SOURCES } from "@/data/sources";
import { Cite, Ext, Section } from "@/components/encyclopedia/widgets";
import { PhotoRail } from "@/components/encyclopedia/photos";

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
        <PhotoRail sectionId="archival-photos" />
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
          several of whom entered Indigenous communities. Free African conquistador Juan Garrido
          accompanied Juan Ponce de León during the April 1513 landfall on Florida’s Atlantic coast, and
          North African explorer Estevanico landed at Tampa Bay with Pánfilo de Narváez in April 1528.{" "}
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
          The Second Seminole War began in December 1835 after the United States tried to enforce
          removal. On December 28, 1835, fighters ambushed Major Francis Dade’s command on the Fort King
          road, and Osceola’s party killed Indian agent Wiley Thompson at Fort King. The war ran until
          1842. Coacoochee (Wild Cat), Abiaka (Sam Jones), Micanopy, Alligator, and Billy Bowlegs all led
          in the field. Osceola was seized under a flag of truce in 1837 and died at Fort Moultrie. On
          December 25, 1837, Seminole fighters met Zachary Taylor at Lake Okeechobee. <Cite n={[4, 21, 45]} />
        </p>
        <p>
          A third war, from 1855 to 1858, ended large-scale fighting when Billy Bowlegs accepted removal.
          About three hundred Seminoles remained in the Everglades, unconquered and outside the reservation
          system imposed on those sent west. <Cite n={[4, 17]} />
        </p>
      </Section>

      <Section id="black-seminoles" title="Black Seminoles & John Horse" level={3} hidden={!visible("black-seminoles")}>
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
          and into Coahuila, Mexico, in 1849–1850. <Cite n={[18, 19]} /> In 1850 Mexico granted land at El
          Moral and later at Nacimiento de los Negros near Múzquiz, in exchange for service as border
          guards against cross-border raids. <Cite n={19} />
        </p>
        <p>
          Other free Black Seminole families reached Andros Island in the Bahamas, remembered locally at
          Red Bays. Together with Nacimiento and the later scout community at Brackettville, Texas, Andros
          marks how far the freedom towns extended beyond Florida. <Cite n={[18, 20]} />
        </p>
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
          Two Indigenous languages anchor Seminole country. Maskókî, or Muscogee / Creek, is spoken among
          many Oklahoma Seminoles and in some Florida families. Mikasuki, a Hitchiti language, is the
          heritage language of the Miccosukee Tribe and of many Florida Seminole ceremonial families.
          Afro-Seminole Creole, an English-lexifier creole related to Gullah, survived among Black Seminole
          descendants in Texas, Oklahoma, and Mexico. English is now the language of government, school,
          and trade. <Cite n={[3, 17, 18]} />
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
          to the stage. Outside the grounds, twentieth-century families also sang Christian hymns, and
          alligator-wrestling villages later added commercial performances for tourists. The ceremonial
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
          dance, and the authority of medicine people. Florida traditionalists and many Miccosukee families
          kept those grounds through the twentieth century. Christian churches, including Baptist
          congregations, are also part of community life in Oklahoma and on the Florida reservations.
          Families often treat the grounds and the church as parallel obligations rather than as a single
          replacement of the older religion. <Cite n={[3, 33]} />
        </p>
      </Section>

      <Section id="land-claims" title="Land claims" hidden={!visible("land-claims")}>
        <p>
          The 1976 Indian Claims Commission award paid money for land. It did not return the Florida
          homeland. Division of that judgment among the Seminole Nation of Oklahoma, the Seminole Tribe of
          Florida, and Florida traditionalists who were not enrolled in either government lasted until
          1990. <Cite n={[3, 4]} />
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
          communities that never left. The entries under Commerce list the sites in chronological order.{" "}
          <Cite n={45} />
        </p>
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

      <Section id="commerce" title="Commerce" hidden={!visible("commerce")}>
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
            The Treaty of Camp Moultrie, signed September 18, 1823, near St. Augustine, promised a large
            reservation in central Florida and payments for twenty years. Settlers invaded the land and
            demanded total removal.
          </li>
          <li>
            The Treaty of Payne’s Landing, signed May 9, 1832, on the Ocklawaha River in Marion County,
            was pressed on a small group of leaders to exchange Florida for land in the West.{" "}
            <Cite n={42} />
          </li>
          <li>
            The Treaty of Fort Gibson, signed March 28, 1833, in present-day Oklahoma, bound seven
            delegates to give up the Florida homeland before the rest of the nation had agreed.{" "}
            <Cite n={43} />
          </li>
          <li>
            The Fort Dade capitulation of March 6, 1837, near the Withlacoochee River, promised that Black
            Seminoles would remain free and keep their property if fighting stopped. Slave catchers arrived
            anyway.
          </li>
          <li>
            The Macomb agreement of May 1839 promised a peace zone in southwest Florida. Federal officials
            abandoned it as settlers pushed south.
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
          Use the picture control in this section — and the same control on every other section — to
          attach photographs you have the right to use. A well-known public example is the 1884 Florida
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
            Photographs you add are stored only in this browser, on this device. They are not uploaded to
            a server. Clearing site data removes them.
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
