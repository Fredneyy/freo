// Teorier som ofte drøftes mot hverandre, side om side. Innholdet er hentet fra kapitlene i kapitler.ts.
export type Sammenligning = {
  id: string;
  tittel: string;
  kapitler: string[]; // slugs, for lenker begge veier
  teorier: string[];
  rader: [aspekt: string, celler: string[]][];
};

export const sammenligninger: Sammenligning[] = [
  {
    id: "etikk",
    tittel: "Utilitarisme, pliktetikk og dydsetikk",
    kapitler: ["15", "16", "17", "18"],
    teorier: ["Utilitarisme", "Pliktetikk", "Dydsetikk"],
    rader: [
      [
        "Hovedtanke",
        [
          "Rett handling gir størst sum av gode konsekvenser for alle berørte (nytteprinsippet).",
          "Noen handlinger er rette eller gale i seg selv, uavhengig av konsekvensene. Det rette har forrang over det gode.",
          "Rett handling er det en dydig person ville gjort. Hovedspørsmålet er hva slags person man bør være.",
        ],
      ],
      ["Sentrale personer", ["Bentham, Mill, Hare, Singer", "Kant (Korsgaard)", "Aristoteles, Anscombe, Foot, Williams, Hursthouse"]],
      [
        "Hva gjør noe rett?",
        [
          "Konsekvensene: lykke (Bentham), høyere gleder (Mill) eller oppfylte preferanser (Hare).",
          "Handlingsregelen og motivet: kan regelen gjøres allmenn, og behandles noen bare som middel?",
          "Karakteren: handlingen uttrykker dyder (ærlighet, mot, omsorg), sett med praktisk fornuft (fronesis), og bidrar til et godt liv (eudaimonia).",
        ],
      ],
      ["Type teori", ["Handlingsorientert ettprinsippteori", "Handlingsorientert ettprinsippteori", "Aktørorientert"]],
      [
        "Moralsk status",
        [
          "Alle som kan føle lykke og lidelse, også dyr og fremtidige generasjoner.",
          "Bare fornuftsvesener. Dyr har bare indirekte betydning.",
          "Hvordan vi behandler dyr og natur, sier noe om karakteren vår (Hursthouse).",
        ],
      ],
      [
        "Spørsmål i casen",
        [
          "Hva er alternativene? Hvem berøres? Hvilke konsekvenser, hvor sterke og hvor sannsynlige? Hva gir størst samlet nytte?",
          "Hva er handlingsregelen? Gir den mening i en verden der alle følger den? Brukes noen bare som middel (samtykke, bedrag, tvang)?",
          "Hvilke roller står personen i? Hvilke dyder og laster står på spill? Hva ville en klok og dydig person gjort?",
        ],
      ],
      [
        "Styrke",
        [
          "Enkel «universalnøkkel»; alle teller likt, også dyr og fremtidige generasjoner.",
          "Beskytter individets rettigheter og verdighet; ingen kan ofres for flertallet. Tar motivet på alvor.",
          "Helhetlig og fleksibel: tar med karakter, følelser, relasjoner og moralsk utvikling.",
        ],
      ],
      [
        "Sterkeste innvending",
        [
          "Kan krenke individets rettigheter, og krever for mye av oss.",
          "Rigid (kan man ikke lyve til morderen på døren?) og gir lite veiledning når plikter kolliderer.",
          "For lite handlingsveiledende, og kanskje relativistisk.",
        ],
      ],
      [
        "Passer godt når",
        [
          "Mange berøres og goder må veies mot hverandre: helse, klima, ressursfordeling.",
          "Samtykke, bedrag, tvang, personvern eller rettigheter står på spill.",
          "Det handler om roller og profesjonsetikk: integritet, ansvarlighet, mot til å varsle.",
        ],
      ],
    ],
  },
  {
    id: "teknologisyn",
    tittel: "Tre teknologisyn",
    kapitler: ["13", "fjelland"],
    teorier: ["Instrumentalisme", "Determinisme", "Relasjonelt syn"],
    rader: [
      [
        "Hovedtanke",
        [
          "Teknologi er nøytrale verktøy. Bruken avgjør om den er god eller dårlig (hammeren: spiker eller hode).",
          "Teknologien legger i større eller mindre grad premissene for samfunnsutviklingen; vi reagerer heller enn å agere.",
          "Vi former teknologien, og den former oss. Det finnes ikke noe skarpt skille mellom menneske og teknologi.",
        ],
      ],
      ["Sentrale personer", ["Pitt", "Marx (optimistisk), Heidegger og Jaspers (dystopisk)", "Ihde, Verbeek, Latour, Barad (og Haraways kyborg)"]],
      [
        "Er teknologi verdiladet?",
        ["Nei, verdinøytral.", "Ja.", "Ja, men verdien skyldes samspillet mellom teknologi, brukere og kontekst."],
      ],
      [
        "Hvem styrer?",
        [
          "Vi, med politiske, etiske, juridiske og økonomiske virkemidler.",
          "Teknologien, mer enn vi tror.",
          "Ingen alene. Hver teknologi må undersøkes i sin kontekst (Verbeek).",
        ],
      ],
      [
        "Spørsmål i casen",
        [
          "Hvem bruker teknologien, og til hva? Hvordan kan bruken reguleres?",
          "Hvilke premisser legger teknologien for samfunnet, uansett hva vi har tenkt?",
          "Hvordan endrer teknologien praksis og verdier hos brukerne, og hvordan former brukerne den?",
        ],
      ],
      [
        "Innvending",
        [
          "Overser at teknologi er verdiladet (Winners broer) og at sosiotekniske nettverk gjør den vanskelig å regulere (Collingridge).",
          "Overser at vi kan velge: motbevegelser som reparasjon og REKO-ringer. Teknologien stiller krav, men bestemmer ikke alt (Fjelland).",
          "Gir få generelle svar; hver teknologi må vurderes for seg.",
        ],
      ],
    ],
  },
  {
    id: "vitenskap",
    tittel: "Popper, bekreftelse og Kuhn",
    kapitler: ["5", "6", "7", "9"],
    teorier: ["Falsifikasjonisme (Popper)", "Bekreftelse (Sober, base rate)", "Paradigmer (Kuhn)"],
    rader: [
      [
        "Hovedtanke",
        [
          "Hypoteser kan aldri bekreftes, bare falsifiseres. Vitenskapen trenger ikke induksjon, bare modus tollens.",
          "Bekreftelse kommer i grader: en test bekrefter en hypotese hvis den er mer sannsynlig etter testen enn før.",
          "Forskning skjer innenfor paradigmer: normalvitenskap, anomalier, krise og revolusjon.",
        ],
      ],
      [
        "Hva er fremskritt?",
        [
          "Formodninger som feiler, elimineres, som i naturlig utvalg. De som overlever, er korroborert.",
          "Kumulativt: mange tester som hver gir litt støtte, gir samlet mye.",
          "Paradigmeskifter der begreper, spørsmål og metoder endres. Paradigmer kan være delvis inkommensurable.",
        ],
      ],
      [
        "Når en prediksjon slår feil",
        [
          "Teorien er falsifisert. Å redde den med ad hoc-hypoteser er pseudovitenskapelig.",
          "Vei sannsynlighetene: er det mer sannsynlig at teorien er feil, eller at instrumentene svikter (Gran Sasso)?",
          "Anomalien legges til side eller skyldes utførelsen. Mange nok gir krise.",
        ],
      ],
      [
        "Spørsmål i casen",
        [
          "Er påstanden falsifiserbar, eller beskyttes den mot kritikk (pseudovitenskap)?",
          "Hvor overraskende er resultatet, og hvor sannsynlig var hypotesen i utgangspunktet? Bør lekfolk lytte til ekspertene?",
          "Hvilket rammeverk tolkes dataene i? Er uenigheten et sammenstøt mellom paradigmer?",
        ],
      ],
      [
        "Innvending",
        [
          "Quine–Duhem: man kan alltid skylde på hjelpehypotesene. Og vi trenger bekreftede teorier når vi bygger broer.",
          "Forskere er uenige om utgangssannsynlighetene, så objektiviteten kan svekkes (Mayo).",
          "Historien passer dårlig (evolusjon og DNA kom uten krise), og teorien kan leses relativistisk, noe Kuhn selv avviste.",
        ],
      ],
    ],
  },
  {
    id: "frihet",
    tittel: "Frihet og rettigheter",
    kapitler: ["19", "20", "21"],
    teorier: ["Mill", "Kant og Wollstonecraft", "Taylor og Nussbaum"],
    rader: [
      [
        "Hva er frihet?",
        [
          "Ikke-innblanding: fravær av hindringer påført av andre (tvang, trusler).",
          "Ikke-dominans: at ingen kan utøve vilkårlig makt over oss. Slaven med en snill herre er ufri.",
          "Positiv frihet: de faktiske mulighetene og evnene til å velge og leve et godt liv.",
        ],
      ],
      [
        "Begrunnelse for rettigheter",
        [
          "Instrumentell: frihet fremmer velferd og fremskritt (utilitaristisk).",
          "Statusbasert: vi har rettigheter i kraft av å være mennesker, uavhengig av konsekvensene.",
          "Rettighetene forutsetter et fellesskap, så plikter overfor det er like grunnleggende (Taylor).",
        ],
      ],
      [
        "Statens rolle",
        [
          "Bare gripe inn for å hindre skade på andre. Ingen hard paternalisme.",
          "Sikre lik frihet for alle: demokrati, motvirke fattigdom, likestilling.",
          "Aktivt sikre kapabiliteter og institusjoner. Avviser at staten kan være nøytral om det gode liv.",
        ],
      ],
      [
        "Spørsmål i casen",
        [
          "Skader handlingen andre, eller bare personen selv? Er inngrepet myk eller hard paternalisme?",
          "Hvilke rettigheter står på spill? Blir noen prisgitt andres vilkårlige vilje (arbeidsgiver, partner, plattform)?",
          "Hva er folk faktisk i stand til å gjøre og være? Hvilke fellesskap og institusjoner trengs?",
        ],
      ],
      [
        "Innvending",
        [
          "Uklart hva som er skade, og rettighetene blir empirisk betinget og svake. Conly forsvarer hard paternalisme.",
          "Mangler begrunnelse (hvorfor ukrenkelig verdighet?) og kan være sirkulær.",
          "Kulturbevaring kan virke konserverende, og kapabilitetslisten kan uttrykke kulturbestemte verdier.",
        ],
      ],
    ],
  },
  {
    id: "natur",
    tittel: "Hva har egenverdi i naturen?",
    kapitler: ["miljoetikk", "baerekraft", "11"],
    teorier: ["Antroposentrisme", "Biosentrisme", "Økosentrisme"],
    rader: [
      [
        "Hva har egenverdi?",
        [
          "Bare mennesker. Naturen har instrumentell verdi for oss.",
          "Alle levende vesener, men ikke nødvendigvis lik moralsk status.",
          "Helheten: økosystemer, også ikke-levende deler som en elv.",
        ],
      ],
      [
        "Sentrale personer",
        ["Aristoteles, Kant, kristendommen (delvis unntak: Bentham og Singer om følende vesener)", "Schweitzer, Paul Taylor", "Leopold"],
      ],
      [
        "Spørsmål i en utbyggingscase",
        [
          "Hva betyr inngrepet for mennesker nå og i fremtiden (økosystemtjenester, friluftsliv, helse)?",
          "Hvilke dyr og planter rammes?",
          "Hva skjer med økosystemet som helhet: myra, elva, artene?",
        ],
      ],
    ],
  },
];
