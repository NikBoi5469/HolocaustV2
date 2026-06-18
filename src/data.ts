import { BentoItem, GhettoCard, CampData, Artifact, Topic } from "./types";

export const TOPICS: Topic[] = [
  {
    id: 1,
    slug: "rise-of-regime",
    title: "The Rise of the Regime & State Discrimination",
    period: "1933 – 1938",
    shortDesc: "The systematic stripping of civil rights, state-sponsored exclusion laws, and organized state violence.",
  },
  {
    id: 2,
    slug: "ghettoization",
    title: "Forced Isolation & Ghettoization",
    period: "1939 – 1941",
    shortDesc: "Confinement of targeted populations to enclosed urban sectors throughout occupied Europe.",
  },
  {
    id: 3,
    slug: "extermination",
    title: "Industrial Extermination Logistics",
    period: "1941 – 1945",
    shortDesc: "The planning of the 'Final Solution' and the network of specialized mass killing centers.",
  },
  {
    id: 4,
    slug: "resistance-human",
    title: "Defiance, Heroism & Human Experience",
    period: "1933 – 1945",
    shortDesc: "Archival diaries, spiritual resistance, and the networks of rescue that defied the terror.",
  },
  {
    id: 5,
    slug: "aftermath-justice",
    title: "Liberation, Justice & Collective Memory",
    period: "1945 – Present",
    shortDesc: "Allied camp liberation, the Nuremberg Trials, and the struggle to reconstruct ruined lives.",
  },
];

export const BENTO_ITEMS: BentoItem[] = [
  {
    id: "enabling-act",
    gridSpan: "md:col-span-2 md:row-span-1",
    title: "The Enabling Act of 1933",
    year: "March 1933",
    tag: "DICTATORIAL MANDATE",
    summary: "Following the Reichstag Fire, Hitler obtained sweeping legislative override powers.",
    details: [
      "Passed on March 23, 1933, to establish total executive control.",
      "Vested Hitler's cabinet with plenary powers to enact laws without parliamentary consent.",
      "Resulted in the immediate suspension of constitutional guarantees of press, speech, and assembly.",
      "Used to systematically outlaw opposition parties, independent trade unions, and civil rights groups."
    ],
    visualType: "document",
    metric: "33%",
    metricLabel: "PLURALITY VOTE IN 1932 FOR NAZI PARTY"
  },
  {
    id: "civil-exclusion",
    gridSpan: "md:col-span-1 md:row-span-1",
    title: "Civil Boycott & Civil Service Ban",
    year: "April 1933",
    tag: "STATE SEGREGATION",
    summary: "State-sponsored boycotting of Jewish shops and immediate dismissal from government offices.",
    details: [
      "April 1, 1933: Nationwide boycott of Jewish-owned businesses and medical/legal practices.",
      "April 7, 1933: Law for the Restoration of the Professional Civil Service dismissed all non-Aryan officials.",
      "Followed by strict quotas in schools and public universities.",
      "Established the legal precedent for defining identity by 'racial biology' over citizenship."
    ],
    visualType: "quote",
    metric: "1st",
    metricLabel: "NATIONWIDE BOYCOTT LAW"
  },
  {
    id: "nuremberg-laws",
    gridSpan: "md:col-span-1 md:row-span-2",
    title: "The Nuremberg Laws",
    year: "Sept 1935",
    tag: "BIOLOGICAL LEGISLATION",
    summary: "Racial codification establishing Jews as second-class citizens under the law.",
    details: [
      "The Reich Citizenship Law stripped German Jews of equal citizenship and political rights.",
      "The Law for the Protection of German Blood and German Honor banned marriages/relations between Jews and Germans.",
      "Jews were defined legally not by religious practices, but by having three or four Jewish grandparents.",
      "Resulted in total social, legal, and economic segregation across the German state."
    ],
    visualType: "document",
    metric: "0.5px",
    metricLabel: "BORDER CRIMES DECLARED"
  },
  {
    id: "sterilization-laws",
    gridSpan: "md:col-span-2 md:row-span-1",
    title: "Eugenic Laws & Sterilization",
    year: "1933 – 1935",
    tag: "STATE RACIAL SCIENCE",
    summary: "Mass forced sterilizations targeting individuals with physical and mental disabilities.",
    details: [
      "Law for the Prevention of Hereditarily Diseased Offspring mandated involuntary sterilization procedures.",
      "Targeted those with congenital mental challenges, epilepsy, and physical disabilities.",
      "Between 320,000 and 350,000 individuals fell victim to state-ordered sterilizations.",
      "Preceded the 'Euthanasia' program (T4), which later constructed experimental gas chambers in six secure facilities."
    ],
    visualType: "chart",
    metric: "350K",
    metricLabel: "INDIVIDUALS COERCIVELY STERILIZED"
  },
  {
    id: "kristallnacht",
    gridSpan: "md:col-span-3 md:row-span-1",
    title: "Kristallnacht: Night of Broken Glass",
    year: "Nov 1938",
    tag: "STATE-SPONSORED POGROM",
    summary: "A violent coordinated assault destroying synagogues, businesses, and homes.",
    details: [
      "Instigated by Joseph Goebbels and Nazi party structures on November 9-10, 1938.",
      "Over 267 synagogues were completely torched, and over 7,500 Jewish-owned establishments looted.",
      "More than 91 Jewish individuals were murdered outright during the two nights of violence.",
      "Approximately 30,000 Jewish men were arrested and transported directly to early concentration camps like Dachau, Buchenwald, and Sachsenhausen."
    ],
    visualType: "map",
    metric: "267",
    metricLabel: "SYNAGOGUES BURNED ENTIRELY"
  }
];

export const GHETTO_CARDS: GhettoCard[] = [
  {
    id: "warsaw",
    name: "Warsaw Ghetto",
    country: "Occupied Poland",
    established: "November 1940",
    population: "460,000 people",
    fact: "Contained up to 30% of Warsaw's population compressed into 2.4% of its geographic envelope.",
    description: "The largest ghetto in Europe. Contained behind a 10-foot-tall brick wall topped with barbed wire. Extreme starvation, exposure, and typhus outbreaks killed tens of thousands. Despite this, a structured underground network orchestrated schools, theaters, and historical excavations.",
    evidenceQuote: "To write this history, we have formed the secret society 'Oneg Shabbat' — we must archive everything so the world learns the truth of our suffering.",
    evidenceSource: "Emanuel Ringelblum, Ghetto Chronicler"
  },
  {
    id: "lodz",
    name: "Łódź Ghetto",
    country: "Occupied Poland",
    established: "April 1940",
    population: "200,000 people",
    fact: "The second-largest and most hermetically sealed ghetto. Engineered as a heavy industrial production pool.",
    description: "Sealed off from external view by wooden fences and patrolled by German border guards. Jews here were forced to produce military clothing, footwear, and equipment for the German war effort inside hundreds of dedicated factories to avoid extermination.",
    evidenceQuote: "Our only passport to survival is labor. We must become indispensable-producing goods that make us too valuable to deport.",
    evidenceSource: "Chaim Rumkowski, Ghetto Chairman"
  },
  {
    id: "theresienstadt",
    name: "Theresienstadt Ghetto",
    country: "Occupied Czechoslovakia",
    established: "November 1941",
    population: "140,000 (total over years)",
    fact: "Cynically used as a 'model settlement' to hide the extermination pipeline from the Red Cross.",
    description: "Functioned as a transit camp for central European Jews. The SS built fake visual storefronts, hosted cultural performances, and produced a propaganda film to deceive local and international observers, before deporting ninety percent of the population to Auschwitz-Birkenau.",
    evidenceQuote: "They forced us to clean the streets, paint the houses, and stage orchestral concerts only when inspectors visited. Once they left, the trains to the East resumed.",
    evidenceSource: "Eva Roubickova, Diary Entry (1944)"
  },
  {
    id: "kovno",
    name: "Kovno Ghetto",
    country: "Occupied Lithuania",
    established: "August 1941",
    population: "40,000 people",
    fact: "Divided into 'Small' and 'Large' sectors, ravaged by brutal mass execution operations (Aktionen).",
    description: "Located near Fort IX, where mobile killing squads (Einsatzgruppen) massacred thousands in nearby pits. Ghetto underground resistance successfully smuggled hundreds of youth into Lithuanian forests to join active anti-Nazi partisan cells.",
    evidenceQuote: "We worked secretly to smuggle children out in laundry baskets or garbage crates, carrying them into the woods where help waited.",
    evidenceSource: "Sara Ginaite, Partisan Fighter"
  }
];

export const CAMPS_DATA: CampData[] = [
  {
    id: "auschwitz",
    name: "Auschwitz-Birkenau",
    location: "Oswiecim, Occupied Poland",
    years: "1940 – 1945",
    type: "Combined Concentration & Extermination Camp",
    estimatedDeaths: "≈ 1,100,000",
    details: "The largest complex. Included a network of labor sub-camps (Monowitz) and specialized industrial Birkenau gas chambers utilizing Zyklon B. 90% of those killed were Jewish.",
    latLong: "50.0274° N, 19.2056° E"
  },
  {
    id: "treblinka",
    name: "Treblinka II",
    location: "Treblinka, Occupied Poland",
    years: "1942 – 1943",
    type: "Pure Extermination Center",
    estimatedDeaths: "≈ 750,000 – 900,000",
    details: "Constructed during Operation Reinhard specifically for rapid assembly-line liquidation. Static carbon-monoxide gas chambers. Prisioners launched a heroic armed revolt in August 1943, destroying much of the compound.",
    latLong: "52.6314° N, 22.0461° E"
  },
  {
    id: "belzec",
    name: "Belzec",
    location: "Belzec, Occupied Poland",
    years: "1942 – 1943",
    type: "Pure Extermination Center",
    estimatedDeaths: "≈ 600,000",
    details: "The first permanent killing center built in eastern Poland under Operation Reinhard. Established the carbon monoxide exhaust gassing procedures. Fewer than seven individuals survived this camp.",
    latLong: "50.3739° N, 23.4735° E"
  },
  {
    id: "sobibor",
    name: "Sobibor",
    location: "Sobibor, Occupied Poland",
    years: "1942 – 1943",
    type: "Pure Extermination Center",
    estimatedDeaths: "≈ 250,000",
    details: "Another Operation Reinhard facility. Site of the famous October 14, 1943 armed revolt where over 300 prisoners successfully breached the minefields and escaped into the wilderness.",
    latLong: "51.4428° N, 23.5936° E"
  },
  {
    id: "chelmno",
    name: "Chelmno",
    location: "Chelmno on Ner, Occupied Poland",
    years: "1941 – 1945",
    type: "Extermination Site",
    estimatedDeaths: "≈ 152,000",
    details: "The first facility to systematically murder victims using custom retrofitted mobile gas vans, wherein engine exhaust was piped directly into hermetically sealed cargo compartments.",
    latLong: "52.1444° N, 18.7183° E"
  },
  {
    id: "majdanek",
    name: "Majdanek",
    location: "Lublin, Occupied Poland",
    years: "1941 – 1944",
    type: "Concentration & Extermination Camp",
    estimatedDeaths: "≈ 78,000 – 235,000",
    details: "Maintained a dual role as slave labor factory and killing center. Liberated fully intact by Soviet forces in June 1944, providing the early physical proof of the industrial slaughter.",
    latLong: "51.2189° N, 22.5975° E"
  }
];

export const ARTIFACTS: Artifact[] = [
  {
    id: "anne-frank-diary",
    title: "The Red Plaid Diary",
    subtitle: "Amsterdam, Netherlands",
    year: "June 1942 – Aug 1944",
    description: "Written by Anne Frank while hiding in a secret annex with her family. It stands as a profound testament to youthful optimism, self-reckoning, and the tragic loss of human potential.",
    fullQuote: "It's a wonder I haven't abandoned all my ideals, they seem so absurd and impractical. Yet I cling to them because I still believe, in spite of everything, that people are truly good at heart.",
    quotedBy: "Anne Frank, 15 years old, Bergen-Belsen Survivor / Victim",
    visualShorthand: "📔"
  },
  {
    id: "wallenberg-schutzpass",
    title: "Swedish Schutz-Pass",
    subtitle: "Budapest, Hungary",
    year: "July 1944 – Jan 1945",
    description: "A highly stylized Swedish protective passport printed under director Raoul Wallenberg. Though lacking legal validity, the elegant blue and yellow seal successfully deceived German authorities.",
    fullQuote: "For me there's no choice. I've taken on this assignment and I could never go home to Stockholm without knowing I've done everything in my human power to save these people.",
    quotedBy: "Raoul Wallenberg, Swedish Diplomat",
    visualShorthand: "📄"
  },
  {
    id: "danish-boat-oar",
    title: "Oar of the Danish Boatlift",
    subtitle: "Øresund Strait",
    year: "October 1943",
    description: "An oar from a Danish fishing boat. When Sweden declared willingness to accept refugees, Danish citizens mobilized a massive secret boatlift, saving over 7,200 Jews from imminent deportations.",
    fullQuote: "The fishermen took us under their nets in the dark of night. They risked their lives and livelihoods. We sat completely silent, hearing only the rhythm of the wooden oars.",
    quotedBy: "Leo Goldberger, Denmark Boatlift Survivor",
    visualShorthand: "🛶"
  },
  {
    id: "warsaw-ring-ashes",
    title: "Ring found in the Rubble",
    subtitle: "Warsaw Ghetto",
    year: "Spring 1943",
    description: "A modest silver wedding band discovered in the charred ruins of the Warsaw Ghetto, where remaining Jewish citizens fortified bunkers and fought an armed rebellion rather than submit to the trains.",
    fullQuote: "We are fighting not to live, but to protect human dignity. We will show that even in death, we are free.",
    quotedBy: "Arie Wilner, Warsaw ZOB Commander",
    visualShorthand: "💍"
  },
  {
    id: "yellow-identification-patch",
    title: "The Mandatory Yellow Star",
    subtitle: "Berlin, Germany",
    year: "September 1941",
    description: "A stark yellow badge inscribed with the quasi-Hebrew lettered term 'Jude'. Mandated for all Jewish persons over age six, it served to mark, isolate, and publicly humiliate wearers.",
    fullQuote: "Once the star was pinned to our chests, we lost our names. We became walking marks, target practice for public insults and random beatings on the street corner.",
    quotedBy: "Victor Klemperer, Academic diarist",
    visualShorthand: "⭐"
  }
];

export const NUREMBERG_TRIALS_FACTS = [
  {
    label: "PALACE OF JUSTICE",
    value: "Nuremberg, Germany"
  },
  {
    label: "CHIEF PROSECUTOR",
    value: "Robert H. Jackson, US Supreme Court"
  },
  {
    label: "MAJOR DEFENDANTS",
    value: "22 Top Nazi Commanders"
  },
  {
    label: "DEATH SENTENCES ISSUED",
    value: "12 Executed / Suicide"
  },
  {
    label: "NEW CRIMES CODIFIED",
    value: "Crimes Against Humanity, Crimes Against Peace"
  }
];
