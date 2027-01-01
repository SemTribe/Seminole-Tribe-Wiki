export type EtymologyRow = {
  dates: string;
  location: string;
  form: string;
  shift: string;
};

export const ETYMOLOGY_ROWS: EtymologyRow[] = [
  {
    dates: "1500s",
    location: "Spanish Caribbean",
    form: "Cimarrón",
    shift: "Spanish for wild or runaway livestock, later applied to people who escaped bondage and lived free beyond colonial control. The root of the English word maroon.",
  },
  {
    dates: "1600s–1700s",
    location: "English Atlantic",
    form: "Maroon / marooning",
    shift: "English adopted the Spanish and French form. To maroon someone was to put them ashore and leave them; a maroon community was a free settlement beyond a colony’s reach.",
  },
  {
    dates: "Early 1700s",
    location: "Muskogee towns & Florida",
    form: "simano-li",
    shift: "Muskogee borrowing of cimarrón, used for people who separated from the older Creek towns — “wild” or “separatist,” not a slur of defeat.",
  },
  {
    dates: "July 1763",
    location: "St. Augustine (British East Florida)",
    form: "Semiolilies",
    shift: "After the Treaty of Paris transferred Florida from Spain to Great Britain, officials in St. Augustine wrote the Muskogee term in an English plural as “Semiolilies.”",
  },
  {
    dates: "November 15–19, 1765",
    location: "Fort Picolata, St. Johns River",
    form: "Treaty of Picolata",
    shift: "Governor James Grant and Superintendent John Stuart met about fifty Creek and Seminole headmen and drew a boundary while leaving interior autonomy in place.",
  },
  {
    dates: "November 21–23, 1767",
    location: "Fort Picolata",
    form: "Second Congress of Picolata",
    shift: "British officials and Seminole leaders confirmed survey marks on the St. Johns and trade rules between St. Augustine merchants and the Alachua towns.",
  },
  {
    dates: "1774–1775",
    location: "Cuscowilla & Talahasochte",
    form: "Siminole",
    shift: "William Bartram and John Stuart, traveling from St. Augustine through Picolata to Ahaya’s capital at Cuscowilla and to Talahasochte on the Suwannee, standardized the spelling “Siminole.”",
  },
];

export type TreatyStop = {
  year: string;
  location: string;
  term: string;
  caption: string;
};

export const TREATY_STOPS: TreatyStop[] = [
  {
    year: "July 1763",
    location: "St. Augustine",
    term: "Semiolilies",
    caption:
      "July 1763 — St. Augustine. After the Treaty of Paris, British officials first recorded simano-li in English plural form as “Semiolilies.”",
  },
  {
    year: "November 15–19, 1765",
    location: "Fort Picolata",
    term: "Treaty of Picolata",
    caption:
      "November 15–19, 1765 — Fort Picolata. Grant and Stuart convened headmen eighteen miles west of St. Augustine and set the 1765 boundary line while interior Seminole towns kept their autonomy.",
  },
  {
    year: "November 21–23, 1767",
    location: "Fort Picolata",
    term: "Second Congress",
    caption:
      "November 21–23, 1767 — Fort Picolata. A second congress ratified survey markers along the St. Johns and formalized trade between St. Augustine and Alachua.",
  },
  {
    year: "1774–1775",
    location: "Cuscowilla & Talahasochte",
    term: "Siminole",
    caption:
      "1774–1775 — Cuscowilla and Talahasochte. Bartram’s route from St. Augustine through Picolata to Ahaya’s capital and the Suwannee fixed the spelling “Siminole,” later Seminole.",
  },
];

export type Monument = {
  site: string;
  place: string;
  record: string;
};

export const MONUMENTS: Monument[] = [
  {
    site: "Paynes Prairie Preserve State Park",
    place: "Near Gainesville, Alachua County",
    record:
      "Marks Paynes Town, a major Alachua Seminole cattle center attacked by Georgia militia in 1812 and 1813.",
  },
  {
    site: "Fort Gadsden Historic Site",
    place: "Apalachicola National Forest, Franklin County",
    record:
      "Preserves the 1816 site of Prospect Bluff, the Negro Fort, where free Black allies and Seminoles farmed and defended a community before American forces destroyed it.",
  },
  {
    site: "Fort Brooke",
    place: "Downtown Tampa, Hillsborough County",
    record:
      "Established in January 1824 after the Treaty of Moultrie Creek. Primary military depot and removal port during the Seminole Wars.",
  },
  {
    site: "Fort King National Historic Landmark",
    place: "Ocala, Marion County",
    record:
      "Built in 1827 as an Indian agency and trading post. Site of the December 28, 1835 attack led by Osceola on agent Wiley Thompson.",
  },
  {
    site: "Dade Battlefield Historic State Park",
    place: "Bushnell, Sumter County",
    record:
      "Monuments and trails for the December 28, 1835 ambush of Major Francis Dade’s column on the Fort King Road.",
  },
  {
    site: "Castillo de San Marcos",
    place: "St. Augustine, St. Johns County",
    record:
      "Formerly Fort Marion. Cells where Osceola, Coacoochee, and other leaders were imprisoned in 1837 before Coacoochee’s escape.",
  },
  {
    site: "Okeechobee Battlefield Historic State Park",
    place: "Near Okeechobee, Okeechobee County",
    record:
      "December 25, 1837 battle where fighters led by Billy Bowlegs, Sam Jones, and Alligator met Colonel Zachary Taylor’s troops.",
  },
  {
    site: "Loxahatchee River Battlefield Park",
    place: "Jupiter, Palm Beach County",
    record:
      "January 1838 battles along the Loxahatchee, where Seminole and Black Seminole warriors fought forces under General Thomas Jesup.",
  },
  {
    site: "Fort Foster State Historic Site",
    place: "Near Zephyrhills, Hillsborough County",
    record: "Reconstructed 1836 wooden stockade guarding the Hillsborough River crossing.",
  },
  {
    site: "Paynes Creek Historic State Park",
    place: "Bowling Green, Hardee County",
    record: "Site of the 1849 attack on Kennedy and Darling’s trading post along the Peace River.",
  },
  {
    site: "Ah-Tah-Thi-Ki Museum",
    place: "Big Cypress Reservation, Clewiston, Hendry County",
    record:
      "Opened in 1997 to keep Seminole artifacts, patchwork, and oral histories on tribal land.",
  },
];
