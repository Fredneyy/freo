// Flervalgsspørsmål for EXPH0600. Konvensjon: alternativer[0] er riktig svar; UI-et stokker rekkefølgen.
// Alle spørsmål er kontrollert mot sammendragene i kapitler.ts (som igjen er kontrollert mot Tenk!).
// Alternativene skal være omtrent like lange, så svaret ikke kan gjettes ut fra lengden.
// Sjekk med: node scripts/sjekk-quiz.mjs

export type QuizSporsmal = {
  id: string;
  kapittel: string;
  sporsmal: string;
  alternativer: [riktig: string, ...feil: string[]];
  forklaring: string;
};

export const quiz: QuizSporsmal[] = [
  // ───────────── DEL 1: Argumentasjonsteori ─────────────
  {
    id: "1-person",
    kapittel: "1",
    sporsmal:
      "I en debatt om vinsalg i butikk svarer motparten: «I fjor måtte du beklage oppførselen din på et nachspiel. Og nå vil du ha vin i butikk!?» Hva slags argumentasjon er dette?",
    alternativer: ["Usaklig personargument", "Stråmannsargument", "Ekvivokering", "Å bekrefte konsekvensen"],
    forklaring:
      "Svaret retter seg mot personen, ikke standpunktet. Selv om påstanden er riktig, er den ikke relevant for om vin bør selges i butikk. Det bryter norm 3 (relevans) og norm 1 (gi grunner).",
  },
  {
    id: "1-straamann",
    kapittel: "1",
    sporsmal:
      "Du argumenterer for at privat bruk av cannabis bør legaliseres. Motdebattanten svarer: «I motsetning til min motstander mener jeg at fri flyt av narkotika er en dårlig idé.» Hva har motdebattanten gjort?",
    alternativer: [
      "Laget en stråmann: gjort synet ditt mer kontroversielt",
      "Gitt et saklig motargument mot riktigheten av standpunktet",
      "Kommet med et usaklig personargument mot deg som debattant",
      "Pekt ut en implisitt påstand som argumentasjonen hviler på",
    ],
    forklaring:
      "Du sa ingenting om «fri flyt av narkotika». Gjengivelsen skaper en skinnuenighet og avsporer debatten. Argumentene hans treffer bare stråmannen, ikke det du faktisk mente.",
  },
  {
    id: "1-person-saklig",
    kapittel: "1",
    sporsmal: "Når kan et personargument være saklig?",
    alternativer: [
      "Når standpunktet gjelder personen, eller kildens troverdighet",
      "Når påstanden om personen er sann og kan dokumenteres",
      "Når personen er en offentlig person, for eksempel en politiker",
      "Aldri, fordi personargumenter alltid bryter relevansnormen",
    ],
    forklaring:
      "«Justisministeren bør ikke ha Stortingets tillit» handler om en person, og da er påstander om personen relevante. Ekspertise er relevant for troverdighet. At en påstand om personen er sann, gjør den ikke relevant.",
  },
  {
    id: "1-bullshit",
    kapittel: "1",
    sporsmal: "Hvorfor mener Harry Frankfurt at «bullshit» er en større trussel mot offentlig debatt enn løgn?",
    alternativer: [
      "Den likegyldige undergraver normene, mens løgneren utnytter dem",
      "Bullshit er alltid usant og derfor vanskeligere å motbevise",
      "Løgn er straffbart, mens bullshit sjelden får konsekvenser",
      "Bullshit brukes mest av politikere, som har størst innflytelse",
    ],
    forklaring:
      "Løgneren vet hva som er sant og forholder seg til normen. Den som farer med bullshit bryr seg ikke om det er riktig eller relevant, og blir det vanlig, mister debattnormene status som felles regler.",
  },
  {
    id: "1-riktig-relevant",
    kapittel: "1",
    sporsmal:
      "Standpunkt: «Kaffedrikking øker risikoen for kreft.» Argument: «De fleste som dør av kreft i Norge, drikker kaffe.» Hvordan bør argumentet vurderes?",
    alternativer: [
      "Trolig riktig, men ikke relevant",
      "Relevant, men ikke riktig",
      "Både riktig og relevant",
      "Verken riktig eller relevant",
    ],
    forklaring:
      "De fleste voksne drikker kaffe, så det stemmer nok. Men det sier ingenting om årsak: de fleste som dør av kreft, har også brukt sko. «Koffein er kreftfremkallende» ville vært motsatt: relevant, men ikke riktig.",
  },
  {
    id: "1-retorisk",
    kapittel: "1",
    sporsmal:
      "En reklame viser en kjent idrettsstjerne som drikker en energidrikk. Mange kjøper drikken, selv om reklamen ikke gir noen grunn til at den er bra. Hva beskriver dette?",
    alternativer: [
      "Retorisk funksjon uten logisk funksjon",
      "Logisk funksjon uten retorisk funksjon",
      "Et argument som er riktig, men ikke relevant",
      "Et sammensatt argument med implisitt premiss",
    ],
    forklaring:
      "Logisk funksjon er evnen til å gi grunner. Retorisk funksjon er evnen til å overbevise, uavhengig av om grunnene er gode. Reklamen overbeviser uten å begrunne.",
  },
  {
    id: "1-motivert",
    kapittel: "1",
    sporsmal:
      "En student synes alle argumentene for å slette studielån er overbevisende, men finner feil i alle argumentene mot. Hva kalles fenomenet?",
    alternativer: ["Motivert resonnering", "Å bekrefte konsekvensen", "Stråmannsargumentasjon", "Usaklig personargument"],
    forklaring:
      "Vi lar oss lettere overbevise av argumenter for det vi ønsker skal være sant. Bokas eksempler er arvingen om arveavgift og studenten om studielån.",
  },
  {
    id: "1-habermas",
    kapittel: "1",
    sporsmal: "Hvorfor er offentlig debatt viktig ifølge Habermas?",
    alternativer: [
      "Åpen debatt er en forutsetning for legitime politiske beslutninger",
      "Debatt er et kunnskapssøkende samarbeid som motvirker overtro",
      "Debatt gir folk mulighet til å uttrykke følelsene sine fritt",
      "Debatt sikrer at flertallet alltid får gjennomslag for sitt syn",
    ],
    forklaring:
      "Habermas knytter debatten til legitimitet: den må være åpen for alle, behandle deltakerne som likeverdige og foregå gjennom saklig argumentasjon. Debatt som kunnskapssøkende samarbeid er Mills begrunnelse.",
  },
  {
    id: "2-sammensatt",
    kapittel: "2",
    sporsmal:
      "«Færre studenter vil fullføre. Statsbudsjettet øker ikke studiestøtten, og uten høyere studiestøtte vil frafallet øke.» Hvordan bør de to siste påstandene analyseres?",
    alternativer: [
      "Som ett sammensatt argument",
      "Som to uavhengige standpunktargumenter",
      "Som en argumentasjonskjede",
      "Som et argument og et motargument",
    ],
    forklaring:
      "Test: hvis statsbudsjettet faktisk økte støtten, ville påstanden om frafall miste relevans, og omvendt. De gir bare en grunn sammen og må tegnes med sammenslåtte piler.",
  },
  {
    id: "2-implisitt",
    kapittel: "2",
    sporsmal:
      "«Norge bør bruke mer på forsvar, for alle NATO-medlemmer forventes å bruke minst 2 % av BNP på forsvar.» Hvilken implisitt påstand forutsetter argumentet?",
    alternativer: [
      "Norge bruker i dag mindre enn 2 % av BNP på forsvar",
      "NATO er en nyttig allianse for et lite land",
      "Forsvaret er viktigere enn helse og skole",
      "Norge bør melde seg ut av NATO hvis kravet ikke oppfylles",
    ],
    forklaring:
      "Bruker Norge allerede over 2 %, er argumentet irrelevant. Den implisitte påstanden gjør argumentet til et sammensatt argument. («Norge er medlem av NATO» er også implisitt.)",
  },
  {
    id: "2-ekvivokering",
    kapittel: "2",
    sporsmal:
      "«Evolusjonsteorien er bare en teori. Man skal aldri stole på en teori. Altså skal man ikke stole på evolusjonsteorien.» Hva er feilen?",
    alternativer: [
      "Ekvivokering: «teori» skifter betydning",
      "Stråmann: evolusjonsteorien fremstilles feil",
      "Å bekrefte konsekvensen: formen er ugyldig",
      "Ingen feil: argumentet er deduktivt gyldig",
    ],
    forklaring:
      "I første premiss er en teori en vitenskapelig begrunnet forklaring, i andre en løs hypotese. Med samme betydning i begge blir én av premissene usann.",
  },
  {
    id: "2-mot-relevans",
    kapittel: "2",
    sporsmal:
      "Standpunkt: «Flere vil bli fagorganisert.» Standpunktargument: «Regjeringen vil øke fagforeningsfradraget.» Motargument: «Økningen er for liten til å gi et ekstra insentiv.» Hva retter motargumentet seg mot?",
    alternativer: [
      "Relevansen til standpunktargumentet",
      "Riktigheten til standpunktargumentet",
      "Standpunktet direkte, som et nytt standpunktargument",
      "Det er et indirekte argument for standpunktet",
    ],
    forklaring:
      "Motargumentet aksepterer at fradraget økes (riktig), men nekter for at det taler for standpunktet. I diagrammet tegnes pilen mot forbindelsen, ikke mot påstanden.",
  },
  {
    id: "2-standpunkt",
    kapittel: "2",
    sporsmal: "Et debattinnlegg har overskriften «Studentrabatten må endres». Hvordan bør du formulere standpunktet?",
    alternativer: [
      "Som én presis påstand med egne ord, med dekning i teksten",
      "Ved å bruke overskriften ordrett, siden den oppsummerer teksten",
      "Ved å sitere den første setningen i innlegget ordrett",
      "Som temaet for teksten, for eksempel «studentrabatter»",
    ],
    forklaring:
      "Overskriften er ofte skrevet av redaksjonen, og temaet er ikke et standpunkt. Her blir standpunktet for eksempel «Studentrabatten på kollektivtransport bør også gjelde studenter over 30». Tolker du for fritt, risikerer du en stråmann.",
  },
  {
    id: "2-konsekvens",
    kapittel: "2",
    sporsmal:
      "«Vi bør innføre bompenger, fordi det vil redusere biltrafikken.» Hvilken implisitt påstand trengs for at konsekvensargumentet skal støtte standpunktet?",
    alternativer: [
      "At redusert biltrafikk er bra",
      "At bompenger vil redusere biltrafikken",
      "At bilistene har råd til bompenger",
      "At bompenger er vanlig i andre byer",
    ],
    forklaring:
      "Et konsekvensargument har en deskriptiv påstand om en følge (som her er uttalt) og en normativ vurdering av følgen, som ofte er implisitt. Det er ofte den normative premissen som er svakt punkt.",
  },
  {
    id: "2-pro-et-contra",
    kapittel: "2",
    sporsmal:
      "En offentlig utredning legger frem argumenter både for og mot en ny lov for å vurdere saken. Hva kalles denne typen argumentasjon?",
    alternativer: ["Pro et contra", "Pro aut contra", "Fordekt standpunkt", "Argumentasjonskjede"],
    forklaring:
      "Pro et contra: både for og mot (utredninger, akademia). Pro aut contra: for eller mot, slik en forsvarsadvokat eller politiker argumenterer.",
  },
  {
    id: "3-tollens",
    kapittel: "3",
    sporsmal: "«Hvis det har regnet, er gaten våt. Gaten er ikke våt. Altså har det ikke regnet.» Hvilken form har argumentet?",
    alternativer: ["Modus tollens (gyldig)", "Modus ponens (gyldig)", "Å bekrefte konsekvensen (ugyldig)", "Induktiv generalisering"],
    forklaring: "Hvis p så q. Ikke q. Altså ikke p. Det er modus tollens, og den er deduktivt gyldig.",
  },
  {
    id: "3-konsekvens",
    kapittel: "3",
    sporsmal: "«Hvis homøopati virker, blir pasientene bedre. Pasientene ble bedre. Altså virker homøopati.» Hva er galt?",
    alternativer: [
      "Bekrefter konsekvensen: placebo kan forklare bedringen",
      "Det er modus tollens, men brukt på feil type eksempel",
      "Premissene er usanne, selv om formen er gyldig",
      "Ingenting: det er modus ponens, som er deduktivt gyldig",
    ],
    forklaring: "Hvis p så q. q. Altså p. Formen er ugyldig fordi q kan ha andre årsaker enn p.",
  },
  {
    id: "3-representativ",
    kapittel: "3",
    sporsmal:
      "En undersøkelse blant 2000 studenter i Oslo konkluderer med hva «nordmenn flest» mener om bompenger. Hva er den viktigste svakheten?",
    alternativer: [
      "Utvalget er ikke representativt for befolkningen",
      "Utvalget på 2000 personer er for lite til å si noe",
      "Det er en deduktiv slutning som ikke er gyldig",
      "Det er et analogiargument med for få likheter",
    ],
    forklaring:
      "Ved induktiv generalisering er størrelse og representativitet kriteriene. 2000 er mye, men studenter i Oslo er ikke som befolkningen ellers.",
  },
  {
    id: "3-abduksjon",
    kapittel: "3",
    sporsmal: "Hva kjennetegner en abduksjon?",
    alternativer: [
      "En slutning til den beste forklaringen av observasjonene",
      "En slutning der konklusjonen følger med logisk nødvendighet",
      "En slutning fra et utvalg til en hel populasjon",
      "En slutning fra ett tilfelle til et annet som ligner",
    ],
    forklaring:
      "Abduksjon vurderes etter forklaringskraft, konservativitet (passer med det vi vet), enkelhet og om den er bedre enn konkurrerende forklaringer.",
  },
  {
    id: "3-analogi",
    kapittel: "3",
    sporsmal: "Hva avgjør hvor godt et analogiargument er?",
    alternativer: [
      "Om likhetene og ulikhetene er relevante",
      "Hvor mange likheter tilfellene har totalt",
      "Om konklusjonen følger logisk av premissene",
      "Hvor stort og representativt utvalget er",
    ],
    forklaring:
      "Kriteriene er relevante likheter og relevante ulikheter. Mange overfladiske likheter hjelper ikke hvis en relevant ulikhet ødelegger sammenligningen.",
  },
  {
    id: "3-gyldighetstest",
    kapittel: "3",
    sporsmal: "Hvordan tester du om et argument er deduktivt gyldig?",
    alternativer: [
      "Sjekk om premissene kan være sanne og konklusjonen usann",
      "Sjekk om konklusjonen virker troverdig ut fra det du vet",
      "Sjekk om alle premissene faktisk er sanne i virkeligheten",
      "Sjekk om argumentet bygger på et stort og representativt utvalg",
    ],
    forklaring:
      "Er det et mulig scenario at argumentet er riktig og standpunktet feil, er argumentet ikke gyldig. Vurder formen, ikke innholdet: at konklusjonen virker troverdig, lurer oss lett (belief bias).",
  },
  {
    id: "3-syllogisme",
    kapittel: "3",
    sporsmal:
      "«De fleste ingeniørstudenter består matte 1. Kari er ingeniørstudent. Altså består Kari matte 1.» Hvilken argumenttype er dette?",
    alternativer: ["Induktiv syllogisme", "Induktiv generalisering", "Modus ponens", "Analogiargument"],
    forklaring:
      "Induktiv syllogisme går fra en generalisering til et enkelttilfelle. Generalisering går motsatt vei, fra et utvalg til en generell påstand. Modus ponens krever «alle», ikke «de fleste».",
  },

  // ───────────── DEL 2: Vitenskapsfilosofi ─────────────
  {
    id: "4-korrelasjon",
    kapittel: "4",
    sporsmal: "Salget av is og antall drukningsulykker øker samtidig. Hva er den beste forklaringen?",
    alternativer: [
      "Varmt vær forårsaker begge",
      "Issalg forårsaker drukning",
      "Drukning forårsaker økt issalg",
      "Sammenhengen må være tilfeldig",
    ],
    forklaring: "Vi observerer korrelasjoner, ikke årsaker. En felles bakenforliggende årsak kan forklare at to ting opptrer sammen.",
  },
  {
    id: "4-blinding",
    kapittel: "4",
    sporsmal: "Hva betyr det at et forsøk er dobbelt blindet?",
    alternativer: [
      "Verken deltakerne eller forskerne vet hvem som får hva",
      "Forsøket er gjentatt av to uavhengige forskergrupper",
      "Både deltakerne og forskerne er anonyme for leserne",
      "Fagfellene vet ikke hvem som har skrevet artikkelen",
    ],
    forklaring:
      "Verken deltakerne eller de som behandler og vurderer resultatene, vet hvem som får hva. Det beskytter mot placebo hos deltakerne og bekreftelsestendens hos forskerne.",
  },
  {
    id: "4-type1",
    kapittel: "4",
    sporsmal:
      "Et legemiddel testes for skadevirkninger. Forskerne konkluderer med at det er ufarlig, men det er faktisk farlig. Hva kaller Tenk! denne feilen?",
    alternativer: ["Type I-feil", "Type II-feil", "Bekreftelsestendens", "Publikasjonsbias"],
    forklaring:
      "I bokas eksempel er type I å tro at legemidlet er ufarlig når det er farlig, og type II å tro at det er farlig når det er ufarlig. Type I er ofte viktigere å unngå, og forsøkene bør designes deretter.",
  },
  {
    id: "4-epistemologi",
    kapittel: "4",
    sporsmal: "Hva er epistemologi?",
    alternativer: [
      "Læren om kunnskap og hva som gjør oppfatninger berettiget",
      "Læren om hva som finnes, og hva virkeligheten består av",
      "Studiet av hvordan folk faktisk danner meninger i hverdagen",
      "Læren om moralens grunnlag og om etiske utsagn kan være sanne",
    ],
    forklaring:
      "Epistemologien er normativ: den vurderer hva som gjør oppfatninger berettiget, og beskriver ikke bare hva folk tror. Spørsmålet om etiske utsagn kan være sanne, hører til metaetikken.",
  },
  {
    id: "4-taus",
    kapittel: "4",
    sporsmal:
      "En erfaren sveiser ser når sømmen er god, men klarer ikke å forklare fullt ut hva hun ser etter. Hva slags kunnskap er dette?",
    alternativer: ["Taus kunnskap", "Teoretisk kunnskap", "Situert kunnskap", "Sann, begrunnet tro"],
    forklaring:
      "Taus kunnskap (Polanyi) er kunnskap vi har, men ikke fullt kan sette ord på. Teoretisk kunnskap er å vite at noe er tilfelle.",
  },
  {
    id: "4-evidens",
    kapittel: "4",
    sporsmal: "Hvorfor snakker Tenk! om evidens og ikke bevis i empirisk vitenskap?",
    alternativer: [
      "Fordi ingenting i empirisk vitenskap er helt sikkert",
      "Fordi bevis bare finnes i samfunnsvitenskapene",
      "Fordi evidens alltid er basert på eksperimenter",
      "Fordi «bevis» er et ord som bare brukes i rettssaker",
    ],
    forklaring:
      "Evidens er informasjon som gjør en hypotese mer eller mindre sannsynlig. Vi tester hypoteser om det uobserverbare mot observasjoner og får aldri sikre bevis.",
  },
  {
    id: "4-ockham",
    kapittel: "4",
    sporsmal: "Hva sier Ockhams barberkniv?",
    alternativer: [
      "Blant ellers like gode hypoteser bør vi velge den enkleste",
      "Vi bør alltid velge hypotesen som forklarer flest observasjoner",
      "En hypotese er vitenskapelig bare hvis den kan falsifiseres",
      "Vi bør forkaste en hypotese ved første avvikende observasjon",
    ],
    forklaring:
      "Boka er forsiktig: enkelhet er et omdiskutert kriterium, og det gjelder bare når hypotesene ellers er like gode. Koherens og forklaringskraft er de andre kriteriene.",
  },
  {
    id: "5-replikerbar",
    kapittel: "5",
    sporsmal: "Big Bang kan ikke gjentas. Hvordan kan teorien likevel oppfylle kravet om replikerbarhet?",
    alternativer: [
      "Det er målingene som må kunne gjentas, ikke selve fenomenet",
      "Den kan ikke det, og er derfor ikke en vitenskapelig teori",
      "Den er bevist matematisk, så replikasjon er unødvendig",
      "Kravet om replikerbarhet gjelder bare samfunnsvitenskapene",
    ],
    forklaring: "Andre forskere kan gjenta målingene av for eksempel bakgrunnsstrålingen og få samme resultat.",
  },
  {
    id: "5-oppdagelse",
    kapittel: "5",
    sporsmal:
      "Tu Youyou fant malariamedisinen artemisinin ved å lese gamle kinesiske tekster. Hva illustrerer dette ved den hypotetisk-deduktive metoden?",
    alternativer: [
      "Hvor hypotesen kommer fra, er likegyldig; testen avgjør",
      "Gamle tekster er en pålitelig kilde til vitenskapelig kunnskap",
      "Hypoteser må utledes deduktivt fra tidligere teorier",
      "Hypotesen er bekreftet fordi den har lang tradisjon bak seg",
    ],
    forklaring:
      "HD-metoden sier ingenting om hvor hypotesen kommer fra (oppdagelseskonteksten), bare om hvordan den begrunnes ved å teste prediksjoner (begrunnelseskonteksten).",
  },
  {
    id: "5-asymmetri",
    kapittel: "5",
    sporsmal: "Hva er asymmetrien mellom bekreftelse og avkreftelse i HD-metoden?",
    alternativer: [
      "Avkreftelse har gyldig form (modus tollens), bekreftelse ikke",
      "Bekreftelse er deduktivt gyldig, mens avkreftelse bare er induktiv",
      "Bekreftelse krever mange tester, mens avkreftelse aldri er mulig",
      "Avkreftelse er helt sikker, mens bekreftelse er umulig å oppnå",
    ],
    forklaring:
      "«Hvis h så e; e; altså h» er å bekrefte konsekvensen og gir bare induktiv støtte. «Hvis h så e; ikke e; altså ikke h» er gyldig. Men heller ikke avkreftelse er sikker, fordi «hvis h så e» bygger på hjelpeantakelser.",
  },
  {
    id: "5-prediksjon",
    kapittel: "5",
    sporsmal: "«Hvis kaken er ferdig, kommer fyrstikken ren ut.» Hva er «fyrstikken kommer ren ut» i HD-metoden?",
    alternativer: [
      "En prediksjon utledet fra hypotesen",
      "Selve hypotesen som skal testes",
      "En hjelpehypotese om instrumentet",
      "Vurderingen av resultatet etter testen",
    ],
    forklaring:
      "Steg 1 er hypotesen (kaken er ferdig). Steg 2 er å utlede en observerbar konsekvens, prediksjonen e. Deretter testes og vurderes den.",
  },
  {
    id: "5-poisson",
    kapittel: "5",
    sporsmal:
      "Fresnels bølgeteori for lys forutså en lys flekk midt i skyggen bak en rund skive (Poisson-flekken). Hvorfor ga funnet sterk støtte?",
    alternativer: [
      "Prediksjonen var overraskende og fastsatt før testen",
      "Prediksjonen ble formulert etter at dataene var samlet",
      "Funnet beviste at bølgeteorien var sann med sikkerhet",
      "Funnet var mulig å gjenta for andre forskere",
    ],
    forklaring:
      "Støtten blir sterkere jo flere, mer varierte og mer overraskende prediksjoner som slår til. Prediksjonen må fastsettes før testen. Bekreftelse er aldri sikker.",
  },
  {
    id: "5-formaal",
    kapittel: "5",
    sporsmal:
      "En sosiolog forklarer en streik ut fra hvilke grunner og hensikter arbeiderne hadde. Hva slags forklaring er dette?",
    alternativer: ["Formålsforklaring", "Årsaksforklaring", "Reduksjonistisk forklaring", "Abduktiv generalisering"],
    forklaring:
      "Årsaksforklaringer viser til hva som forårsaket noe. Formålsforklaringer viser til aktørens grunner og hensikter, og samfunnsvitenskapene må forholde seg til aktørenes egne tolkninger.",
  },
  {
    id: "5-hjerteinfarkt",
    kapittel: "5",
    sporsmal: "Symptomer på hjerteinfarkt ble lenge forsket på med menn som norm. Hva illustrerer dette?",
    alternativer: [
      "At bias kan styre hvilke hypoteser som blir testet",
      "At HD-metoden ikke kan brukes i medisinsk forskning",
      "At kvinners symptomer ikke kan observeres direkte",
      "At replikasjon er umulig når utvalget er skjevt",
    ],
    forklaring:
      "Kvinners symptomer ble oversett. Det er en kritikk av vitenskapens sosiale og institusjonelle side, ikke av HD-metoden som testskjema.",
  },
  {
    id: "6-falsifiserbar",
    kapittel: "6",
    sporsmal: "Hvilken påstand er ikke falsifiserbar?",
    alternativer: [
      "Klistremerkene rebalanserer kroppens energifrekvens",
      "Klistremerkene er laget av samme materiale som NASA bruker",
      "Jorda er flat, og horisonten er en lysrefleksjon",
      "Universet startet med Big Bang for 13,8 milliarder år siden",
    ],
    forklaring:
      "Påstanden om energifrekvens er for vag til å kunne vises usann. NASA-påstanden kunne testes, og måtte dementeres. Flat jord er falsifiserbar (og falsifisert), men forsvares med ad hoc-hypoteser.",
  },
  {
    id: "6-psykoanalyse",
    kapittel: "6",
    sporsmal: "Hvorfor mente Popper at psykoanalysen er pseudovitenskap?",
    alternativer: [
      "Den kan forklare all atferd, og forbyr derfor ingenting",
      "Den hadde for få tilhengere blant de ledende forskerne",
      "Den var allerede falsifisert av mange eksperimenter",
      "Den bygget på induksjon i stedet for på deduksjon",
    ],
    forklaring:
      "Den forklarer både den som dytter et barn i vannet og den som redder det. En teori som passer med alt, forutsier ingenting. Relativitetsteorien tok derimot en risiko (Eddington 1919).",
  },
  {
    id: "6-quine-duhem",
    kapittel: "6",
    sporsmal: "Hva sier Quine–Duhem-tesen?",
    alternativer: [
      "Slår en prediksjon feil, kan feilen ligge i en hjelpehypotese",
      "En hypotese kan aldri falsifiseres, bare bekreftes i grader",
      "To konkurrerende teorier kan ikke sammenlignes på en nøytral måte",
      "Alle observasjoner er teoriavhengige og derfor upålitelige",
    ],
    forklaring:
      "Prediksjonen har formen «hvis h og h1, h2 …, så e». Slår e feil, vet vi bare at minst én er gal. Popper gir ikke noe kriterium for hvilken som skal forkastes.",
  },
  {
    id: "6-korroborert",
    kapittel: "6",
    sporsmal: "Hva mener Popper med at en hypotese er korroborert?",
    alternativer: [
      "Den har overlevd strenge tester, men er ikke bekreftet",
      "Den er bekreftet av mange uavhengige observasjoner",
      "Den er bevist sann ved deduksjon (modus tollens)",
      "Den er akseptert av et flertall av forskerne på feltet",
    ],
    forklaring:
      "For Popper gir ikke observasjoner induktiv støtte. En korroborert hypotese er bare foreløpig ikke falsifisert, til tross for gode forsøk.",
  },
  {
    id: "6-adhoc",
    kapittel: "6",
    sporsmal:
      "Flatjordtilhengere forklarer satellittbilder av en rund jord som konspirasjon og horisonten som lysrefleksjon. Hva kalles slike tilleggsantakelser?",
    alternativer: ["Ad hoc-hypoteser", "Nullhypoteser", "Korroborerte hypoteser", "Falsifiserbare prediksjoner"],
    forklaring:
      "En ad hoc-hypotese innføres for å redde en teori fra falsifisering, uten uavhengig støtte. Slik blir en falsifiserbar påstand ufalsifiserbar i praksis.",
  },
  {
    id: "6-neptun",
    kapittel: "6",
    sporsmal:
      "Uranus' bane stemte ikke med Newtons teori. Adams og Le Verrier postulerte en ukjent planet og fikk rett: Neptun. Hvorfor er dette et problem for Popper?",
    alternativer: [
      "Å redde teorien med en ad hoc-hypotese viste seg å være rimelig",
      "Det viser at Newtons teori aldri kunne falsifiseres i prinsippet",
      "Det viser at astronomi ikke følger den hypotetisk-deduktive metoden",
      "Oppdagelsen var tilfeldig og bekreftet derfor ingenting",
    ],
    forklaring:
      "Planeten ble postulert uten uavhengig grunn, altså ad hoc. Forskere forkaster sjelden teorier ved første avvik, og det er ofte rimelig.",
  },
  {
    id: "6-induksjon",
    kapittel: "6",
    sporsmal: "Hva er Humes induksjonsproblem, slik Tenk! fremstiller det?",
    alternativer: [
      "At vi mangler et prinsipielt skille mellom gode og dårlige induksjoner",
      "At induktive slutninger alltid er usikre, slik at vi aldri kan vite noe",
      "At induktive slutninger er deduktivt ugyldige og derfor bør forkastes",
      "At vi ikke kan observere årsaker, bare korrelasjoner mellom fenomener",
    ],
    forklaring:
      "Problemet er ikke at induksjon er usikker. Det er at vi ikke har noe prinsipielt svar på hvorfor metaller som utvider seg, støtter en generalisering, mens bussreisende født på primtallsdager ikke gjør det.",
  },
  {
    id: "7-overraskelse",
    kapittel: "7",
    sporsmal: "Hvorfor bekrefter observasjonen «butleren har hender» nesten ikke hypotesen om at han er øksemorderen?",
    alternativer: [
      "Nesten alle har hender, så det er forventet også om han er uskyldig",
      "Observasjonen er ikke forventet dersom han faktisk er øksemorderen",
      "Hypotesen om at butleren er morderen har lav base rate",
      "Observasjonen kan ikke falsifiseres, og gir derfor ingen støtte",
    ],
    forklaring:
      "Overraskelsesprinsippet (Sober): e bekrefter h i den grad e er forventet hvis h er sann, og overraskende hvis h er usann. Det første er oppfylt, men ikke det andre.",
  },
  {
    id: "7-baserate",
    kapittel: "7",
    sporsmal: "En sykdom rammer 1 av 1 million. En test er 99 % pålitelig, og du tester positivt. Hva er riktig?",
    alternativer: [
      "Sannsynligheten øker, men det er mest sannsynlig at testen tok feil",
      "Det er 99 % sannsynlig at du er syk, siden testen er 99 % pålitelig",
      "Testen sier ingenting i det hele tatt, siden sykdommen er så sjelden",
      "Det er omtrent 50 % sannsynlig at du er syk, siden testen kan slå feil",
    ],
    forklaring:
      "Av en million testede får 10 000 falskt positivt svar, mens bare én er syk. Base rate-en må tas med: sannsynligheten øker fra 1/1 000 000 til ca. 1/10 000.",
  },
  {
    id: "7-bekreftelse",
    kapittel: "7",
    sporsmal: "Hva betyr det at en test bekrefter en hypotese?",
    alternativer: [
      "Hypotesen er mer sannsynlig etter testen enn før",
      "Hypotesen er bevist sann gjennom testen",
      "Hypotesen har overlevd et forsøk på falsifisering",
      "Hypotesen er akseptert av fagfellene som vurderte testen",
    ],
    forklaring:
      "Bekreftelse kommer i grader og er kumulativ: mange tester som hver gir litt støtte, gir samlet mye. Å overleve falsifiseringsforsøk er Poppers korroborering.",
  },
  {
    id: "7-design",
    kapittel: "7",
    sporsmal: "Hvorfor sluttet komplekse organismer å bekrefte designhypotesen etter Darwin?",
    alternativer: [
      "Kompleksitet var ikke lenger overraskende om design var usant",
      "Designhypotesen ble falsifisert av nye fossilfunn",
      "Komplekse organismer viste seg å være mye enklere enn man trodde",
      "Darwin viste at designhypotesen ikke var falsifiserbar",
    ],
    forklaring:
      "Før Darwin var alternativet rene tilfeldigheter. Med evolusjonsteorien fantes en annen forklaring. Designhypotesen ble ikke falsifisert, men en bedre forklaring tok over.",
  },
  {
    id: "7-gran-sasso",
    kapittel: "7",
    sporsmal:
      "Målinger ved Gran Sasso antydet nøytrinoer raskere enn lyset. Hvorfor var det rimelig å tro at instrumentene sviktet?",
    alternativer: [
      "Relativitetsteorien var svært godt bekreftet fra før",
      "Popper sier at man alltid skal skylde på instrumentene",
      "Resultatet var ikke falsifiserbart og dermed uvitenskapelig",
      "Nøytrinoer kan ikke observeres, så målingen var meningsløs",
    ],
    forklaring:
      "Base rate forklarer reaksjonen: teorien var så godt bekreftet at instrumentfeil var mer sannsynlig. Popper sliter med å begrunne hvorfor det var rimelig.",
  },
  {
    id: "7-eksperter",
    kapittel: "7",
    sporsmal: "Hvorfor kan det være rasjonelt for ikke-eksperter å stole på eksperter?",
    alternativer: [
      "Å vurdere hvor overraskende evidens er, krever fagkunnskap",
      "Eksperter tar aldri feil innenfor sitt eget fagområde",
      "Konsensus blant eksperter er det samme som sannhet",
      "Ikke-eksperter har ikke rett til å mene noe om fagspørsmål",
    ],
    forklaring:
      "Dødsfall kort tid etter koronavaksinen var forventet statistisk sett, men det krever bakgrunnskunnskap å se. Eksperter kan ta feil, men vurderer statistisk sett bedre (epistemologisk arbeidsdeling).",
  },
  {
    id: "8-kudos",
    kapittel: "8",
    sporsmal:
      "En forsker som er finansiert av et oljeselskap, toner ned negative miljøfunn. Hvilken av Mertons normer brytes tydeligst?",
    alternativer: ["Desinteresse", "Kommunisme", "Universalisme", "Organisert skeptisisme"],
    forklaring:
      "Desinteresse: personlige, politiske og økonomiske interesser skal ikke påvirke resultatet. (Det bryter også kommunismen, men interessekonflikten er kjernen.)",
  },
  {
    id: "8-phacking",
    kapittel: "8",
    sporsmal: "Hva er p-hacking?",
    alternativer: [
      "Å kjøre mange analyser på samme data til noe blir signifikant",
      "At bare positive funn blir publisert, mens negative overses",
      "Å bruke data fra andre forskere uten å oppgi kilden",
      "At fagfeller avviser artikler fra konkurrerende miljøer",
    ],
    forklaring:
      "Med 1/20 sjanse for falsk positiv per analyse får man fort tilfeldige funn. Det bidrar til replikasjonskrisen. At bare positive funn publiseres, er publikasjonsbias.",
  },
  {
    id: "8-publikasjonsbias",
    kapittel: "8",
    sporsmal:
      "Ti studier finner ingen effekt av et kosttilskudd og blir aldri publisert. Én studie finner en effekt og blir publisert. Hva kalles dette?",
    alternativer: ["Publikasjonsbias", "P-hacking", "Bekreftelsestendens", "Organisert skeptisisme"],
    forklaring:
      "Positive funn publiseres oftere enn negative. Tilfeldige positive funn kan da få et virkningsløst middel til å se ut som et vidundermiddel.",
  },
  {
    id: "8-naturlige-slag",
    kapittel: "8",
    sporsmal: "Gull er grunnstoffet med atomnummer 79. Hva slags kategori er «gull» ifølge boka?",
    alternativer: ["Et naturlig slag", "Et interaktivt slag", "En sosial konstruksjon", "Et paradigme"],
    forklaring:
      "Naturlige slag finnes i naturen uavhengig av oss. Kategorier som arter, epoker og «planet» (Pluto) speiler i større grad våre interesser.",
  },
  {
    id: "8-interaktive-slag",
    kapittel: "8",
    sporsmal:
      "Diagnosen «alkoholiker» kan endre hvordan de som får den, ser seg selv og oppfører seg. Hva kaller Hacking slike kategorier?",
    alternativer: ["Interaktive slag", "Naturlige slag", "Situert kunnskap", "Tilpassede preferanser"],
    forklaring: "Interaktive slag er kategorier om mennesker som påvirker dem som kategoriseres, for eksempel psykiatriske diagnoser.",
  },
  {
    id: "8-standpunkt",
    kapittel: "8",
    sporsmal: "Hva hevder standpunktepistemologien (Harding)?",
    alternativer: [
      "Marginaliserte grupper kan ha epistemologiske fordeler",
      "Alle sosiale posisjoner gir like god tilgang til kunnskap",
      "Bare forskere uten bias kan produsere objektiv kunnskap",
      "Hvilket standpunkt man har, avgjør hva som er sant",
    ],
    forklaring:
      "Marginaliserte grupper må forholde seg både til sitt eget og det dominerende perspektivet. Eksempler: forskning på endometriose og urfolks miljøkunnskap. Det er ikke relativisme.",
  },
  {
    id: "8-longino",
    kapittel: "8",
    sporsmal: "Hvilken av disse er ikke med blant Longinos kriterier for upartiskhet i vitenskapen?",
    alternativer: ["Desinteresse", "Fora for kritikk", "Felles standarder", "At kritikk tas opp"],
    forklaring:
      "Longinos kriterier: fora for kritikk, at kritikk faktisk tas opp, felles standarder og likhet mellom epistemologiske samfunn. Desinteresse er en av Mertons normer og er ikke med.",
  },
  {
    id: "9-normalvitenskap",
    kapittel: "9",
    sporsmal: "Hva er normalvitenskap ifølge Kuhn?",
    alternativer: [
      "Problemløsning innenfor et paradigme som ikke selv blir utfordret",
      "Forsøk på å falsifisere de grunnleggende antakelsene i faget",
      "Vitenskap som følger den hypotetisk-deduktive metoden",
      "Perioden der flere paradigmer konkurrerer om å vinne",
    ],
    forklaring: "Normalvitenskap krever konsensus om rammeverket. Du kan ikke forske på DNA-struktur og samtidig lure på om gener finnes.",
  },
  {
    id: "9-galileo",
    kapittel: "9",
    sporsmal: "«De lo av Galileo, og han fikk rett. De ler av meg også.» Hvorfor er dette et dårlig argument?",
    alternativer: [
      "Nesten alle som bryter med konsensus, tar faktisk feil",
      "Galileo tok egentlig feil om at jorda går rundt sola",
      "Det er et usaklig personargument mot dem som ler",
      "Konsensus i vitenskapen har alltid vist seg å være riktig",
    ],
    forklaring:
      "Dette kalles Galileo gambit. Å bli avvist sier lite om at man har rett. Konsensus fortjener normalt autoritet, men har ikke alltid rett: Wegener fikk gjennomslag da platetektonikken ga en mekanisme.",
  },
  {
    id: "9-inkommensurabel",
    kapittel: "9",
    sporsmal: "Hva betyr det at to paradigmer er inkommensurable?",
    alternativer: [
      "De mangler et helt nøytralt grunnlag for sammenligning",
      "Det ene paradigmet er bevist feil av det nye paradigmet",
      "De handler om helt ulike deler av virkeligheten",
      "De gir nøyaktig de samme prediksjonene om verden",
    ],
    forklaring:
      "«Masse» betyr ikke helt det samme hos Newton og Einstein. Boka viser likevel at sammenligning er mulig: de er enige om hvor Merkur står på himmelen, men teoriene predikerer ulikt.",
  },
  {
    id: "9-syklus",
    kapittel: "9",
    sporsmal: "Hva kommer rett før en vitenskapelig revolusjon i Kuhns modell?",
    alternativer: [
      "Krise fordi anomaliene hoper seg opp",
      "Normalvitenskap innenfor paradigmet",
      "En falsifisering av hovedteorien",
      "Bred konsensus om et nytt rammeverk",
    ],
    forklaring: "Syklusen: paradigme → normalvitenskap → anomalier → krise → revolusjon → nytt paradigme → normalvitenskap.",
  },
  {
    id: "9-relativisme",
    kapittel: "9",
    sporsmal: "Hvordan svarer boka på påstanden om at Kuhns teori fører til relativisme?",
    alternativer: [
      "Terrenget er uavhengig av oss, selv om vi tegner kartene",
      "Alle paradigmer er like riktige, så relativismen er korrekt",
      "Observasjoner er helt teorinøytrale og avgjør alltid saken",
      "Bare det nyeste paradigmet kan gi oss sann kunnskap",
    ],
    forklaring:
      "Vi lager teorier og kategorier, men uansett paradigme blir ikke hvit fluesopp spiselig. Observasjoner trenger ikke være helt teorinøytrale, bare noe begge sider kan enes om.",
  },
  {
    id: "9-teoriavhengig",
    kapittel: "9",
    sporsmal: "Hva betyr det at observasjoner er teoriavhengige?",
    alternativer: [
      "Data må tolkes i lys av teori for å gi mening",
      "Observasjoner er fullstendig bestemt av teorien",
      "Teorier kan ikke testes mot observasjoner",
      "Bare eksperter kan gjøre gyldige observasjoner",
    ],
    forklaring:
      "Sporene i et tåkekammer må tolkes. Men teoriavhengighet betyr ikke at observasjoner er bestemt av teori: vi observerer stadig noe annet enn vi forventet.",
  },
  {
    id: "9-anomali",
    kapittel: "9",
    sporsmal: "Hva er en anomali i Kuhns forstand?",
    alternativer: [
      "Et resultat som ikke passer paradigmet",
      "En hypotese som er falsifisert av data",
      "Et nytt paradigme som tar over feltet",
      "En regel som styrer normalvitenskapen",
    ],
    forklaring:
      "Anomalier skyldes gjerne feil i utførelsen eller legges til side. Først når mange nok hoper seg opp, blir det krise.",
  },
  {
    id: "10-reduksjonisme",
    kapittel: "10",
    sporsmal: "Hvilken påstand om reduksjonisme stemmer med boka?",
    alternativer: [
      "En tese om språk: påstander om X kan oversettes til påstander om Y",
      "Det samme som å mene at alt som finnes, i bunn og grunn er fysisk",
      "Synet at vitenskapen bør bruke færrest mulig hypoteser og begreper",
      "Synet at samfunnsvitenskapene står høyest i vitenskapenes hierarki",
    ],
    forklaring: "Man kan mene at alt er fysisk og likevel avvise reduksjonisme. Vi trenger både nedbørskart og veikart, selv om det er én virkelighet.",
  },
  {
    id: "10-blomster",
    kapittel: "10",
    sporsmal:
      "En fysiker, en biolog og en antropolog forklarer hvorfor blomstene er røde på tre ulike måter. Hva er bokas poeng?",
    alternativer: [
      "Alle kan ha rett; hvilken som er best, avhenger av spørsmålet",
      "Fysikerens forklaring er riktigst, fordi fysikken er mest grunnleggende",
      "Bare én av dem kan ha rett, og det må avgjøres ved eksperiment",
      "Antropologens forklaring kan reduseres til biologens forklaring",
    ],
    forklaring:
      "Refleksjon av lys, tilpasning til pollinerende insekter og kulturelle normer kan alle være riktige samtidig. Hvilken som er best, avhenger av hva vi lurer på.",
  },
  {
    id: "10-scientisme",
    kapittel: "10",
    sporsmal: "Hva er scientisme?",
    alternativer: [
      "Overdreven ydmykhet overfor naturvitenskapene",
      "Synet at vitenskapene ikke kan gi sikker kunnskap",
      "Kritikk av at samfunnsvitenskap bruker kvantitative mål",
      "Synet at hver disiplin må ha sin egen metode",
    ],
    forklaring:
      "Scientisme fører til forsøk på å gjøre samfunnsvitenskapene mer naturvitenskapelige, med fare for at målene justeres etter metodene.",
  },
  {
    id: "10-kart",
    kapittel: "10",
    sporsmal: "«Vi trenger både nedbørskart og veikart.» Hva skal metaforen vise?",
    alternativer: [
      "Én virkelighet betyr ikke at én type forklaring er nok",
      "Alle forklaringer kan reduseres til fysikkens språk",
      "Det finnes ingen virkelighet uavhengig av kartene våre",
      "Vitenskap og hverdagskunnskap er to ulike virkeligheter",
    ],
    forklaring: "Forskjellige kart over samme terreng er forenlig med realisme. Det er et argument mot reduksjonisme, ikke mot at det finnes én virkelighet.",
  },
  {
    id: "10-hierarki",
    kapittel: "10",
    sporsmal: "Hvordan begrunnes ideen om et vitenskapenes hierarki med fysikken som mest grunnleggende?",
    alternativer: [
      "Fysikkens lover er de mest universelle",
      "Fysikken har flest forskere og mest penger",
      "Fysikken er den eldste av vitenskapene",
      "Fysikken bruker HD-metoden, de andre ikke",
    ],
    forklaring:
      "Cartwright og Dupré innvender at virkeligheten ikke har noen fundamental, enhetlig orden, og at selv fysikkens lover bare er universelle i en idealisert forstand.",
  },
  {
    id: "10-metode",
    kapittel: "10",
    sporsmal: "Hva mener boka om enhet i vitenskapene?",
    alternativer: [
      "Det kan finnes felles prinsipper, men ikke én felles metode",
      "Alle disipliner bør bruke den samme eksperimentelle metoden",
      "Metodevalg er vilkårlige, så horoskop er en like god metode",
      "Alle vitenskaper kan i prinsippet reduseres til fysikk",
    ],
    forklaring:
      "Logikk, overraskelsesprinsippene og observasjon kan være felles, så metodevalg er ikke vilkårlige. Men ulike spørsmål krever ulike tilnærminger (Higgs-bosonet vs. en gjeng i New York).",
  },

  // ───────────── DEL 3: Natur-, menneske- og teknologisyn ─────────────
  {
    id: "11-teleologi",
    kapittel: "11",
    sporsmal:
      "«Eikenøtten har eiketreformen i seg og vil bli et eiketre hvis forholdene er gode.» Hvilket natursyn uttrykker dette?",
    alternativer: [
      "Det teleologiske (Aristoteles)",
      "Det mekanistiske (Descartes, Newton)",
      "Det evolusjonære (Darwin)",
      "Det kvantemekaniske",
    ],
    forklaring:
      "Teleologi forklarer prosesser ut fra målet (telos) de utvikler seg mot. Det mekanistiske synet forklarer ut fra delene og hvordan de virker på hverandre.",
  },
  {
    id: "11-sekundaer",
    kapittel: "11",
    sporsmal: "I det mekanistiske natursynet er fargen på et eple en …",
    alternativer: ["sekundær egenskap", "primær egenskap", "formålsårsak ved eplet", "substansens form"],
    forklaring:
      "Primære egenskaper er målbare (størrelse, form, bevegelse). Farge, lukt og smak er sekundære: sanseapparatets reaksjon på de primære.",
  },
  {
    id: "11-mekanistisk",
    kapittel: "11",
    sporsmal: "Hvilken påstand hører til det mekanistiske natursynet?",
    alternativer: [
      "Alle forandringer forklares med bevirkende årsaker",
      "Himmellegemene følger en egen fysikk over månen",
      "Ting søker mot sitt naturlige sted i kosmos",
      "Naturen forklares ut fra målet den utvikler seg mot",
    ],
    forklaring:
      "Det mekanistiske synet har bare bevirkende årsaker og universelle lover, uten egen himmelfysikk. De andre påstandene hører til Aristoteles' natursyn.",
  },
  {
    id: "11-darwin",
    kapittel: "11",
    sporsmal: "Hva betyr evolusjonsteorien for forholdet mellom mennesker og dyr?",
    alternativer: [
      "Forskjellen er en gradsforskjell, også mentalt",
      "Bare mennesker har en sjel som kan tenke",
      "Mennesket er utviklingens mål og står øverst",
      "Dyr er maskiner, mens mennesker har fri vilje",
    ],
    forklaring:
      "Naturlig utvalg er blindt og uten hensikt. Etter Darwin kan vi ikke lenger plassere mennesket øverst i et verdihierarki.",
  },
  {
    id: "11-kvante",
    kapittel: "11",
    sporsmal: "Hvordan bryter kvantemekanikken med det mekanistiske natursynet?",
    alternativer: [
      "Naturen er ikke deterministisk, og målingen påvirker systemet",
      "Den viser at naturen har et mål den utvikler seg mot",
      "Den viser at bare primære egenskaper finnes i naturen",
      "Den gjeninnfører Aristoteles' skille mellom himmel og jord",
    ],
    forklaring:
      "Bevegelser skjer i kvantesprang og beskrives med sannsynligheter. Vi står ikke utenfor naturen vi undersøker.",
  },
  {
    id: "11-midgley",
    kapittel: "11",
    sporsmal: "Hva mener Midgley om mekanistiske forklaringer av liv?",
    alternativer: [
      "De er nyttige, men vi trenger også funksjoner og hensikter",
      "De er feil og bør erstattes av teleologiske forklaringer",
      "De kan i prinsippet forklare alt ved levende organismer",
      "De gjelder dyr, men ikke mennesker, som har fri vilje",
    ],
    forklaring:
      "Mekanistiske modeller har gitt enorm kunnskap, men liv kan ikke forklares fullt ut mekanistisk, og ting kan forstås på flere måter samtidig.",
  },
  {
    id: "12-kompatibilisme",
    kapittel: "12",
    sporsmal: "Hvordan forstår Hobbes fri vilje?",
    alternativer: [
      "Vi er frie når ingenting hindrer oss, selv om ønskene er bestemt",
      "Vi er frie fordi handlingene ikke er bestemt av tidligere årsaker",
      "Fri vilje er en illusjon, så vi har ikke moralsk ansvar",
      "Vi er frie fordi sinnet er en egen, ikke-fysisk substans",
    ],
    forklaring:
      "Hobbes er kompatibilist: frihet er forenlig med determinisme. Friheten er minimal; en møll som flyr mot lyset, er fri på samme måte. At handlingene ikke er bestemt, er libertarianisme, og at fri vilje er en illusjon, er hard determinisme.",
  },
  {
    id: "12-elisabeth",
    kapittel: "12",
    sporsmal: "Hva var Elisabeth av Böhmens innvending mot Descartes?",
    alternativer: [
      "Et ikke-utstrakt sinn kan ikke påvirke en utstrakt kropp",
      "Vi kan tvile på at vi tenker, ikke bare på at vi har kropp",
      "Dyr må også ha sinn, siden de oppfører seg som mennesker",
      "Sinnet kan realiseres i mange ulike fysiske materialer",
    ],
    forklaring:
      "Bare ting med utstrekning kan påvirke hverandre kausalt. Dette er interaksjonsproblemet. Hun forsvarte selv monisme: sinnet er også materielt.",
  },
  {
    id: "12-multippel",
    kapittel: "12",
    sporsmal:
      "Både mennesker, blekkspruter og i prinsippet marsboere kan ha smerte, selv om hjernene er bygd helt ulikt. Hvilken teori passer dette best med?",
    alternativer: ["Funksjonalisme", "Identitetsteori", "Substansdualisme", "Hard determinisme"],
    forklaring:
      "Multippel realisering: en mental tilstand defineres av sin funksjonelle profil (input, output, andre tilstander), ikke av materialet. Identitetsteorien binder smerte til bestemte nevrale prosesser.",
  },
  {
    id: "12-mary",
    kapittel: "12",
    sporsmal:
      "Mary vet alt fysisk om fargesyn, men har bare sett svart-hvitt. Når hun ser en rød tomat, lærer hun noe nytt. Hva skal dette vise?",
    alternativer: [
      "At ikke alle fakta er fysiske fakta",
      "At sinnet kan utvides med teknologi",
      "At symbolbehandling ikke gir forståelse",
      "At hjernen er plastisk og kan endre seg",
    ],
    forklaring:
      "Jacksons kunnskapsargument rammer fysikalismen. Det peker på forklaringsgapet mellom tredjepersons- og førstepersonsperspektivet: det vanskelige bevissthetsproblemet.",
  },
  {
    id: "12-otto",
    kapittel: "12",
    sporsmal: "Otto har alzheimer og slår opp adressen til museet i notatboken sin. Inga husker den. Hva mener Clark og Chalmers?",
    alternativer: [
      "Notatboken er en del av Ottos sinn",
      "Otto vet egentlig ikke hvor museet er",
      "Ottos sinn er svekket, mens Ingas er intakt",
      "Bare biologiske prosesser kan være mentale",
    ],
    forklaring:
      "Notatboken har samme funksjon som Ingas hukommelse. Tesen om utvidet sinn bygger på funksjonalismen: det er funksjonen som teller, ikke om prosessen skjer i hjernen.",
  },
  {
    id: "12-identitet",
    kapittel: "12",
    sporsmal: "Hvilken innvending rammer identitetsteorien?",
    alternativer: [
      "Samme mentale tilstand kan ha ulike hjernetilstander",
      "Interaksjonsproblemet: sinnet kan ikke bevege kroppen",
      "Teorien forklarer ikke hvorfor hjernen trenger oksygen",
      "Teorien gjør sinnet til en egen, ikke-fysisk substans",
    ],
    forklaring:
      "Nevroplastisitet: ALS-pasienter kan kommunisere via andre nevroner og BCI. Hjerneaktiviteten for samme oppgave varierer også fra person til person. Interaksjonsproblemet rammer dualismen.",
  },
  {
    id: "12-young",
    kapittel: "12",
    sporsmal: "Hva hevder Iris Marion Young i «Throwing like a Girl»?",
    alternativer: [
      "Sosial objektivering svekker kvinners kroppslige «jeg kan»",
      "Biologiske forskjeller forklarer hvordan kvinner kaster",
      "Kvinner har en annen type sinn enn menn, ifølge fysikken",
      "Kroppen er en maskin som styres av et ikke-fysisk sinn",
    ],
    forklaring:
      "Kvinners kroppslige «jeg kan» svekkes til «jeg kan ikke» på grunn av sosial objektivering, ikke biologi. Det er et feministisk perspektiv på kroppsliggjøring.",
  },
  {
    id: "13-instrumentalisme",
    kapittel: "13",
    sporsmal:
      "«En hammer kan brukes til å slå inn spiker eller til å slå noen i hodet. Det er bruken som avgjør.» Hvilket teknologisyn er dette?",
    alternativer: ["Teknologisk instrumentalisme", "Teknologisk determinisme", "Relasjonelt teknologisyn", "Transhumanisme"],
    forklaring:
      "Instrumentalismen ser teknologi som nøytrale verktøy vi styrer. Determinismen og det relasjonelle synet mener at teknologien er verdiladet.",
  },
  {
    id: "13-skraaplan",
    kapittel: "13",
    sporsmal: "«Tillater vi ChatGPT på skolen, slutter elevene å tenke selv.» Hva slags argument er dette, og hva er svakheten?",
    alternativer: [
      "Et skråplansargument: følgen er langt fra nødvendig",
      "Et analogiargument med for få relevante likheter",
      "En stråmann av dem som vil tillate ChatGPT i skolen",
      "Et deduktivt gyldig argument med usanne premisser",
    ],
    forklaring:
      "Skråplansargumenter («tillater vi A, fører det til B») er problematiske fordi B sjelden følger nødvendig av A. De finnes også hos Platon om skrift og hos Turkle om sosiale medier.",
  },
  {
    id: "13-sosioteknisk",
    kapittel: "13",
    sporsmal: "Hvorfor er bilen vanskelig å regulere bort, ifølge boka?",
    alternativer: [
      "Den er vevd inn i et nettverk av veier, lover og arbeidsplasser",
      "Teknologien bestemmer samfunnsutviklingen fullt ut, uten unntak",
      "Biler er verdinøytrale verktøy, og bruken er alltid privat",
      "Politikerne mangler den tekniske kunnskapen som trengs",
    ],
    forklaring:
      "Collingridge: når teknologien først er vevd inn i et sosioteknisk nettverk av aktører, gir det gjensidig avhengighet som gjør den vanskelig å endre.",
  },
  {
    id: "13-winner",
    kapittel: "13",
    sporsmal:
      "Robert Moses bygde lave broer over veiene til Jones Beach, slik at busser ikke kom frem. Hva bruker Winner eksempelet til å vise?",
    alternativer: [
      "At teknologier kan ha politiske og verdiladde følger",
      "At teknologi er nøytral, og at bare bruken avgjør",
      "At teknologien alltid bestemmer samfunnsutviklingen",
      "At ingeniører bør ta politiske beslutninger selv",
    ],
    forklaring:
      "«Technologies have politics.» Fattige og fargede, som var avhengige av buss, ble holdt unna. Analysen er kanskje ensidig, men poenget står: teknologier har verdiladde følger.",
  },
  {
    id: "13-relasjonelt",
    kapittel: "13",
    sporsmal: "Hva kjennetegner det relasjonelle teknologisynet?",
    alternativer: [
      "Mennesker og teknologi former hverandre gjensidig",
      "Teknologi er et nøytralt verktøy som mennesker styrer",
      "Teknologien legger premissene, og vi bare reagerer",
      "Teknologi bør brukes til å forbedre menneskekroppen",
    ],
    forklaring:
      "Ihde, Latour og Barad avviser det skarpe skillet mellom menneske og teknologi. Hver teknologi må undersøkes i sin kontekst (Verbeek).",
  },
  {
    id: "13-tosidighet",
    kapittel: "13",
    sporsmal: "Digitalisering gjør offentlige tjenester enklere, men kan skape digitalt utenforskap. Hva illustrerer dette?",
    alternativer: ["Teknologiens tosidighet", "Teknologisk determinisme", "Et skråplansargument", "Transhumanisme"],
    forklaring: "Teknologier gir positive muligheter, men har verdimessige følger som unnslipper vår fulle kontroll.",
  },
  {
    id: "data-kinesisk",
    kapittel: "datamaskiner",
    sporsmal: "Hva skal Searles kinesiske rom vise?",
    alternativer: [
      "At korrekt symbolbehandling ikke er det samme som forståelse",
      "At datamaskiner aldri vil kunne bestå Turingtesten",
      "At mennesker ikke kan lære kinesisk ved hjelp av regelbøker",
      "At sinnet kan utvides til notatbøker og datamaskiner",
    ],
    forklaring:
      "Syntaks gir ikke semantikk. Utenfra ser det ut som rommet forstår kinesisk, men ingen gjør det. Searle mener derfor sterk KI er umulig; datamaskiner kan bare simulere forståelse.",
  },
  {
    id: "data-frame",
    kapittel: "datamaskiner",
    sporsmal:
      "Magnus Carlsen kan bruke sjakkstrategi i andre spill, mens en sjakkmaskin ikke kan det. Hvilket problem illustrerer dette?",
    alternativer: ["Berammingsproblemet", "Det vanskelige bevissthetsproblemet", "Interaksjonsproblemet", "Induksjonsproblemet"],
    forklaring:
      "Maskinen vet ikke hva i bakgrunnen som er endret fra én kontekst til en annen, med mindre det er programmert inn. Dreyfus: vi handler ut fra en livsverden.",
  },
  {
    id: "data-bevissthet",
    kapittel: "datamaskiner",
    sporsmal: "Hva er forskjellen på intelligens og bevissthet i teksten om datamaskiner?",
    alternativer: [
      "Intelligens er noe man gjør, bevissthet er noe man er",
      "Ingen forskjell: en intelligent nok maskin er bevisst",
      "Intelligens er biologisk, mens bevissthet er teknisk",
      "Bevissthet kan måles med Turingtesten, intelligens ikke",
    ],
    forklaring:
      "Intelligens er problemløsning og atferd; bevissthet er subjektiv erfaring. Mer kunstig intelligens gir derfor ikke automatisk kunstig bevissthet. Turingtesten måler atferd.",
  },
  {
    id: "data-turing",
    kapittel: "datamaskiner",
    sporsmal: "Hva måler Turingtesten, ifølge Bøhn?",
    alternativer: [
      "Om maskinen kan imitere intelligent atferd",
      "Om maskinen har subjektiv, bevisst erfaring",
      "Om maskinen forstår betydningen av ordene",
      "Om maskinen kan følge regler i en livsform",
    ],
    forklaring:
      "Testen måler atferd: intelligens forstått som kompleks problemløsning. Den er en god test for svak KI, men sier ingenting om forståelse eller bevissthet.",
  },
  {
    id: "data-wittgenstein",
    kapittel: "datamaskiner",
    sporsmal: "Hvorfor følger ikke maskiner regler i Wittgensteins forstand?",
    alternativer: [
      "De tar ikke del i en sosial praksis som kan korrigere dem",
      "De har for lite data til å lære alle reglene",
      "De klarer ikke å handle i samsvar med reglene",
      "Reglene deres er skrevet av mennesker, ikke av dem selv",
    ],
    forklaring:
      "Å følge en regel er mer enn å handle i samsvar med den. Regelfølging er en praksis i et fellesskap, og privat regelfølging er umulig. Maskiner handler bare i samsvar med regler.",
  },
  {
    id: "data-sterk-ki",
    kapittel: "datamaskiner",
    sporsmal: "Hva er forskjellen på svak og sterk KI (Searle)?",
    alternativer: [
      "Svak KI imiterer tenkning, sterk KI tenker og forstår",
      "Svak KI er regelstyrt, sterk KI bruker maskinlæring",
      "Svak KI består Turingtesten, sterk KI gjør det ikke",
      "Svak KI er programvare, sterk KI er maskinvare",
    ],
    forklaring:
      "Svak KI er imitasjon, som en papegøye. Sterk KI er reell tenkning med forståelse. Dreyfus påpeker at også maskinlæring er regelfølging på input.",
  },

  // ───────────── DEL 4: Etikk ─────────────
  {
    id: "14-normativ",
    kapittel: "14",
    sporsmal: "Hvilket utsagn er normativt?",
    alternativer: [
      "Eiendomsskatt er urettferdig overfor pensjonister",
      "De fleste mennesker lyver flere ganger i uken",
      "Oljeprisen bør falle når produksjonen avtar neste år",
      "Flertallet av nordmenn støtter aktiv dødshjelp",
    ],
    forklaring:
      "Normative utsagn vurderer. De kan bruke «er», og et «bør» kan uttrykke en deskriptiv prediksjon, slik som om oljeprisen.",
  },
  {
    id: "14-naturlig",
    kapittel: "14",
    sporsmal: "«Økologisk mat er bedre fordi den er mer naturlig.» Hva er problemet?",
    alternativer: [
      "Det er en appell til det naturlige",
      "Det er en stråmann av konvensjonelt landbruk",
      "Det er en kulturrelativistisk slutning",
      "Ingen problem: det naturlige er godt",
    ],
    forklaring:
      "At noe er naturlig, sier ikke i seg selv at det er godt. Slutningen går fra «er» til «bør» (Humes lov), like ugyldig som å si at homofili er galt fordi det er «unaturlig», eller rett fordi det er «naturlig».",
  },
  {
    id: "14-kulturrelativisme",
    kapittel: "14",
    sporsmal: "Hvilken innvending mot kulturrelativismen trekker boka frem?",
    alternativer: [
      "Den gjør moralsk fremskritt umulig",
      "Den bygger på en bestemt religion",
      "Den gjør moral til et spørsmål om smak",
      "Den er for lite opptatt av toleranse",
    ],
    forklaring:
      "Hvis rett er det kulturen til enhver tid mener, var kvinnesakskvinnene i 1888 umoralske. At moral er et spørsmål om smak, er nihilistisk ekspressivisme, og kulturrelativismen krever tvert imot toleranse.",
  },
  {
    id: "14-ekspressivisme",
    kapittel: "14",
    sporsmal: "«Når jeg sier at dødsstraff er galt, betyr det bare: Dødsstraff, bu!» Hvilket syn er dette?",
    alternativer: ["Ekspressivisme", "Kulturrelativisme", "Objektivisme", "Utilitarisme"],
    forklaring:
      "Ekspressivismen er en form for nihilisme: moralutsagn uttrykker bare følelser og kan ikke være sanne. Innvending: da har ingen rett eller galt om Talibans angrep på Malala.",
  },
  {
    id: "14-metaetikk",
    kapittel: "14",
    sporsmal: "«Kan etiske utsagn være sanne eller usanne?» Hvilket felt hører spørsmålet til?",
    alternativer: ["Metaetikk", "Normativ etikk", "Dydsetikk", "Epistemologi"],
    forklaring:
      "Metaetikken undersøker moralens grunnlag og natur, men tar ikke selv stilling til hva som er moralsk. Normativ etikk studerer hva som gjør noe riktig eller galt.",
  },
  {
    id: "14-hume",
    kapittel: "14",
    sporsmal: "Hva sier Humes lov?",
    alternativer: [
      "Vi kan ikke slutte bare fra hva som er, til hva som bør være",
      "Moralske utsagn uttrykker bare følelser og kan ikke være sanne",
      "Det som er naturlig, er også moralsk godt",
      "Hva som er rett, avhenger av kulturen man tilhører",
    ],
    forklaring:
      "Vi kan se slagene i et overfall, men ikke at det er galt. Hare kalte det «Humes lov». Det andre synet er ekspressivisme, det tredje appell til det naturlige og det fjerde kulturrelativisme.",
  },
  {
    id: "14-nihilisme",
    kapittel: "14",
    sporsmal: "Hvorfor kalles nihilismen selvundergravende?",
    alternativer: [
      "Den som argumenterer for den, forutsetter normen om sannferdighet",
      "Den gjør at alt alvorlig blir et spørsmål om smak og behag",
      "Den viser at alle kulturer har felles grunnleggende normer",
      "Den bygger på en slutning fra hva som er, til hva som bør være",
    ],
    forklaring:
      "Å argumentere forutsetter at man bør si det som er sant. At alt blir smak (også Talibans angrep på Malala), er en annen innvending mot nihilismen.",
  },
  {
    id: "15-vurdering",
    kapittel: "15",
    sporsmal: "Etter en ulykke diskuterer vi om sjåføren bør klandres. Hva slags situasjon er dette?",
    alternativer: ["En vurderingssituasjon", "En beslutningssituasjon", "Et kollektivt handlingsproblem", "En dydsregel"],
    forklaring: "Vurderingssituasjoner er tilbakeskuende (ros eller klander). Beslutningssituasjoner er fremoverskuende: hva bør vi gjøre?",
  },
  {
    id: "15-beslutning",
    kapittel: "15",
    sporsmal:
      "Et ingeniørteam diskuterer om de bør velge et billigere, men mindre sikkert materiale. Hva slags situasjon er dette?",
    alternativer: [
      "En beslutningssituasjon",
      "En vurderingssituasjon",
      "Et spørsmål om passivt ansvar",
      "Et tilfelle av moralsk flaks",
    ],
    forklaring:
      "Valget ligger foran dem, så situasjonen er fremoverskuende. Passivt ansvar og klander hører til vurderingssituasjoner, etter at noe har skjedd.",
  },
  {
    id: "15-aktor",
    kapittel: "15",
    sporsmal: "Hva er hovedspørsmålet i en aktørorientert etisk teori?",
    alternativer: [
      "Hva slags person bør jeg være?",
      "Hvilken handling gir best konsekvenser?",
      "Hvilke plikter gjelder uansett følger?",
      "Hvem har skylden for det som skjedde?",
    ],
    forklaring:
      "Aktørorienterte teorier (dydsetikk) handler om hva slags person man bør være. Handlingsorienterte teorier (utilitarisme, pliktetikk) gir prinsipper for hvilke handlinger som er rette.",
  },
  {
    id: "15-handling",
    kapittel: "15",
    sporsmal: "Hva gir en handlingsorientert etisk teori?",
    alternativer: [
      "Generelle prinsipper for hvilke handlinger som er rette",
      "En beskrivelse av hvordan folk faktisk handler i praksis",
      "Et ideal for hva slags person man bør være og bli",
      "En metode for å avgjøre om moralutsagn kan være sanne",
    ],
    forklaring:
      "Utilitarisme og pliktetikk er handlingsorienterte. Idealet for hva slags person man bør være, er dydsetikkens (aktørorientert). Om moralutsagn kan være sanne, er metaetikk.",
  },
  {
    id: "15-ettprinsipp",
    kapittel: "15",
    sporsmal: "Hva menes med at utilitarisme og pliktetikk er ettprinsippteorier?",
    alternativer: [
      "Én målestokk skal avgjøre alle spørsmål om rett og godt",
      "De bygger hele teorien på ett enkelt tankeeksperiment",
      "De handler bare om én situasjon: beslutningssituasjonen",
      "De ble utviklet av én filosof hver, Bentham og Kant",
    ],
    forklaring: "Lykkes en ettprinsippteori, har vi en «universalnøkkel» til nye moralske spørsmål.",
  },
  {
    id: "15-forrang",
    kapittel: "15",
    sporsmal: "Hvilken teori sier at det rette har forrang over det gode?",
    alternativer: ["Pliktetikk", "Utilitarisme", "Dydsetikk", "Kulturrelativisme"],
    forklaring:
      "Pliktetikken: rett handling følger moralske plikter, uavhengig av konsekvensene. Utilitarismen sier tvert imot at rett handling gir de beste konsekvensene.",
  },
  {
    id: "15-dydig",
    kapittel: "15",
    sporsmal: "«Rett handling er det en dydig person ville gjort.» Hvilken teori uttrykker dette?",
    alternativer: ["Dydsetikk", "Pliktetikk", "Utilitarisme", "Preferanseutilitarisme"],
    forklaring: "Dydsetikken spør først hva slags menneske man bør være. Rett handling er det en dydig person typisk ville gjort (Hursthouse).",
  },
  {
    id: "16-grensenytte",
    kapittel: "16",
    sporsmal: "Hvorfor kan en utilitarist argumentere for omfordeling fra rike til fattige?",
    alternativer: [
      "Avtakende grensenytte: en krone gir mer lykke til den som har lite",
      "Fordi en rettferdig fordeling har verdi i seg selv, uansett lykke",
      "Fordi de rike har brutt en perfekt plikt til å hjelpe andre",
      "Fordi alle har en naturlig rett til lik inntekt og formue",
    ],
    forklaring:
      "100 000 kr betyr mye for den som tjener 300 000, lite for en millionær. For utilitaristen teller bare summen av lykke, ikke fordelingen, og insentiver taler for at noe ulikhet kan gi større sum.",
  },
  {
    id: "16-lykkepille",
    kapittel: "16",
    sporsmal:
      "Mange ville takket nei til en lykkepille som ga konstant lykke uten forbindelse til virkeligheten. Hvilken teori fanger dette best?",
    alternativer: ["Preferanseutilitarisme", "Benthams hedonistiske utilitarisme", "Kulturrelativisme", "Ekspressivisme"],
    forklaring:
      "Preferanseutilitarismen sier at det gode er at preferanser oppfylles, og man kan foretrekke et ekte liv fremfor mest mulig lykkefølelse.",
  },
  {
    id: "16-singer",
    kapittel: "16",
    sporsmal: "Hva mener Singer med artssjåvinisme?",
    alternativer: [
      "Å vekte lidelse lavere fordi den rammer et dyr",
      "At mennesker og dyr alltid må behandles helt likt",
      "At bare mennesker kan ha moralsk status",
      "At arter har egenverdi og derfor må bevares",
    ],
    forklaring:
      "Singer sammenligner det med rasisme. Lik moralsk status betyr ikke lik behandling: mennesker og dyr har ulike behov. For utilitaristen har arter ikke egenverdi, bare individer.",
  },
  {
    id: "16-krevende",
    kapittel: "16",
    sporsmal:
      "Du bruker 10 000 kr på en ferie i stedet for å redde sju mennesker fra sult i ett år. Hvilken innvending mot utilitarismen illustrerer dette?",
    alternativer: [
      "At den krever for mye av den enkelte",
      "At den krenker individers rettigheter",
      "At den ikke løser kollektive handlingsproblemer",
      "At den ikke tar hensyn til konsekvenser",
    ],
    forklaring: "Singer biter i det sure eplet: vi handler faktisk galt når vi bruker penger på luksus (eller flaskevann).",
  },
  {
    id: "16-nytteprinsippet",
    kapittel: "16",
    sporsmal: "Hva sier nytteprinsippet?",
    alternativer: [
      "Velg alternativet med størst sum av gode konsekvenser for alle",
      "Velg alternativet som gir størst nytte for deg og dine nærmeste",
      "Velg alternativet som bryter færrest moralske plikter",
      "Velg det alternativet en dydig og klok person ville valgt",
    ],
    forklaring:
      "Alle berørte teller likt. Et vaksineprogram er riktig selv om noen friske får alvorlige bivirkninger, hvis nettosummen blir best.",
  },
  {
    id: "16-mill",
    kapittel: "16",
    sporsmal: "Hva skiller Mill fra Bentham i synet på lykke?",
    alternativer: [
      "Mill mener noen gleder er kvalitativt bedre enn andre",
      "Mill mener lykke er at preferansene våre blir oppfylt",
      "Mill mener bare mennesker kan føle ekte lykke",
      "Mill mener lykke bare kan måles i intensitet og varighet",
    ],
    forklaring:
      "Mill: avanserte gleder (intellekt, poesi) er kvalitativt bedre, fordi de som har prøvd begge, foretrekker dem. Bentham: et enkelt spill er like mye verdt som poesi. Preferanser er preferanseutilitarismen.",
  },
  {
    id: "16-forventet",
    kapittel: "16",
    sporsmal: "Risikoen for at en hund har rabies, er 1 av 1000. Hvordan avgjør en utilitarist om du bør ta vaksinen etter bittet?",
    alternativer: [
      "Med forventet nytte: utfallets verdi ganget med sannsynligheten",
      "Ved å følge en plikt til alltid å beskytte sitt eget liv",
      "Ved å se på de faktiske konsekvensene etter at det har skjedd",
      "Ved å spørre hva legen, som ekspert, mener er riktig",
    ],
    forklaring:
      "Ved usikre konsekvenser ganges nytten med sannsynligheten. Vaksinen er riktig hvis livet er verdt mer enn tusen ganger bryet med vaksinen.",
  },
  {
    id: "16-moralsk-flaks",
    kapittel: "16",
    sporsmal: "To sjåfører kjører like uaktsomt, men bare den ene treffer et barn. Hvilket begrep beskriver at vi klandrer denne sjåføren mer?",
    alternativer: ["Moralsk flaks", "Forventet nytte", "Avtakende grensenytte", "Kollektivt handlingsproblem"],
    forklaring:
      "Moralsk flaks (Nagel): faktiske konsekvenser som skyldes flaks eller uflaks, påvirker likevel hvor mye vi klandrer noen. Mellomløsningen er å se på hva man burde ha forutsett.",
  },
  {
    id: "17-universalitet",
    kapittel: "17",
    sporsmal: "Hvorfor er det galt å gi et falskt løfte ifølge universalitetsformuleringen?",
    alternativer: [
      "Hvis alle gjorde det, ville ingen tro på løfter lenger",
      "Fordi det gir dårlige konsekvenser for den som blir lurt",
      "Fordi en dydig og ærlig person ikke ville gjort det",
      "Fordi det er forbudt i de fleste kulturer i verden",
    ],
    forklaring:
      "Gjort til allmenn lov motsier handlingsregelen seg selv. Det er en perfekt plikt: brudd gir en selvmotsigelse når handlingsregelen universaliseres.",
  },
  {
    id: "17-humanitet",
    kapittel: "17",
    sporsmal: "Hvorfor er det ikke galt å ta en taxi ifølge humanitetsformuleringen?",
    alternativer: [
      "Sjåføren er brukt som middel, men ikke bare som middel",
      "Fordi konsekvensene er gode både for deg og for sjåføren",
      "Fordi formuleringen bare gjelder nære relasjoner",
      "Fordi plikten til å hjelpe andre er en uperfekt plikt",
    ],
    forklaring:
      "Sjåføren har frivillig gått med på det. Formuleringen sier aldri bare som middel, men alltid samtidig som mål: respekter andres frihet og fornuft.",
  },
  {
    id: "17-hypotetisk",
    kapittel: "17",
    sporsmal: "«Hvis du vil bestå eksamen, bør du lese.» Hva slags imperativ er dette?",
    alternativer: ["Hypotetisk", "Kategorisk", "Perfekt plikt", "Dydsregel"],
    forklaring: "Et hypotetisk imperativ er betinget av et mål du har. Et kategorisk imperativ gjelder uansett mål.",
  },
  {
    id: "17-uperfekt",
    kapittel: "17",
    sporsmal: "Plikten til å hjelpe andre er hos Kant en …",
    alternativer: ["uperfekt plikt", "perfekt plikt", "hypotetisk imperativ", "dydsregel"],
    forklaring:
      "Uperfekte plikter (hjelpe andre, utvikle egne evner) kan oppfylles på flere måter og ikke i hver situasjon. Perfekte plikter (ikke lyve) må alltid oppfylles.",
  },
  {
    id: "17-autonomi",
    kapittel: "17",
    sporsmal: "Hva er grunnlaget for menneskeverd hos Kant?",
    alternativer: [
      "Autonomi: at vi gir oss selv moralloven",
      "Evnen til å føle lykke og lidelse",
      "At vi er skapt i Guds bilde",
      "At vi har gode karaktertrekk (dyder)",
    ],
    forklaring:
      "Fornuftige vesener gir seg selv moralloven (selvlovgivning). Evnen til å føle lykke og lidelse er utilitarismens kriterium for moralsk status.",
  },
  {
    id: "17-snik",
    kapittel: "17",
    sporsmal: "«Jeg sniker i køen for å komme først frem.» Hvorfor består ikke handlingsregelen universaliseringstesten?",
    alternativer: [
      "Hvis alle sniker, finnes det ingen kø å snike i",
      "Fordi de andre i køen blir irritert og lei seg",
      "Fordi en dydig person ville ventet på tur",
      "Fordi det er forbudt ved lov å snike i kø",
    ],
    forklaring:
      "Snik forutsetter at andre følger køen. Det er selvmotsigende å ville både snike og at alle sniker. Konsekvenser for de andre i køen er utilitaristisk tenkning.",
  },
  {
    id: "17-status",
    kapittel: "17",
    sporsmal: "Hvem har moralsk status hos Kant?",
    alternativer: ["Bare fornuftsvesener", "Alle som kan føle smerte", "Alle levende vesener", "Hele økosystemer"],
    forklaring:
      "Dyr har bare indirekte betydning: den som er grusom mot dyr, blir også følelsesløs mot mennesker. Korsgaard mener teorien kan utvides til dyr.",
  },
  {
    id: "17-morder",
    kapittel: "17",
    sporsmal:
      "«Du kan ikke lyve, selv for en morder som spør hvor vennen din gjemmer seg.» Hvilken innvending mot pliktetikken peker dette på?",
    alternativer: [
      "At den kan være for rigid",
      "At den krever for mye av oss",
      "At den ser bort fra motivet",
      "At den er for opptatt av konsekvenser",
    ],
    forklaring:
      "Pliktetikken kritiseres for å være rigid og for å gi lite veiledning når plikter kolliderer. At den krever for mye, er en innvending mot utilitarismen.",
  },
  {
    id: "18-fronesis",
    kapittel: "18",
    sporsmal: "Hva er fronesis i dydsetikken?",
    alternativer: [
      "Praktisk fornuft: å se hva dyden krever i en situasjon",
      "Et godt og blomstrende liv, ofte oversatt med lykke",
      "Et positivt karaktertrekk, for eksempel mot eller ærlighet",
      "Å følge universelle regler uten unntak i alle situasjoner",
    ],
    forklaring:
      "Fronesis er en etisk kompetanse som utvikles over tid. Et blomstrende liv er eudaimonia, og et positivt karaktertrekk er en dyd.",
  },
  {
    id: "18-tanke",
    kapittel: "18",
    sporsmal:
      "En mann kan redde enten kona si eller en fremmed fra drukning, og lurer på om det er moralsk tillatt å redde kona. Hva mener Williams?",
    alternativer: [
      "Han har en tanke for mye: relasjonene våre teller moralsk",
      "Han bør redde den som gir størst samlet lykke for flest",
      "Han bør redde den fremmede for å være helt upartisk",
      "Han bør trekke lodd, slik at begge får lik sjanse",
    ],
    forklaring:
      "Moralen kan ikke abstrahere bort hvem vi er og hvem vi står i forhold til. Det er en kritikk av upartiske teorier som utilitarisme og pliktetikk.",
  },
  {
    id: "18-eudaimonia",
    kapittel: "18",
    sporsmal: "Hva betyr eudaimonia?",
    alternativer: ["Et godt, blomstrende liv", "Praktisk fornuft", "Følelse av nytelse", "Selvlovgivning"],
    forklaring:
      "Eudaimonia oversettes ofte med «lykke», men betyr objektiv lykke: et blomstrende liv. Hos Aristoteles er praktisk fornuft (fronesis) veien dit.",
  },
  {
    id: "18-vennlighet",
    kapittel: "18",
    sporsmal: "Hvorfor er en person med vennlighet som dyd ikke bare en som alltid er «snill»?",
    alternativer: [
      "Dyden er å forstå hva vennlighet krever i situasjonen",
      "Fordi vennlighet er en last når den går for langt",
      "Fordi dyder bare gjelder overfor familie og venner",
      "Fordi snillhet er en perfekt plikt, ikke en dyd",
    ],
    forklaring:
      "Å ha en dyd er å verdsette og forstå den, og se hva den krever i en konkret situasjon. Noen ganger krever vennlighet at man sier noe ubehagelig.",
  },
  {
    id: "18-relativisme",
    kapittel: "18",
    sporsmal: "Er dydsetikken relativistisk fordi synet på dyder varierer mellom kulturer? Hva svarer boka?",
    alternativer: [
      "Forståelsen av dydene varierer, men dydene er ikke relative",
      "Ja, og derfor kan den ikke brukes i flerkulturelle samfunn",
      "Nei, fordi dydene er de samme som Kants perfekte plikter",
      "Ja, men det er en styrke, fordi alle kulturer har rett",
    ],
    forklaring: "Christensen og Nussbaum: at forståelsen av dydene varierer, betyr ikke at dydene selv er relative.",
  },
  {
    id: "18-anscombe",
    kapittel: "18",
    sporsmal: "Hva kritiserer Anscombe ved moderne moralfilosofi?",
    alternativer: [
      "Jakten på allmenne prinsipper som dømmer handlinger",
      "At den legger for stor vekt på karakter og følelser",
      "At den ikke tar konsekvensene av handlinger på alvor",
      "At den overser at moralen er relativ til kulturen",
    ],
    forklaring:
      "Utilitarisme og pliktetikk søker prinsipper som fungerer som en domstol for handlinger. Anscombe vil heller gå tilbake til Aristoteles og spørre hva mennesker trenger for å leve godt.",
  },
  {
    id: "18-hursthouse",
    kapittel: "18",
    sporsmal: "Hvordan svarer Hursthouse på at dydsetikken gir for lite handlingsveiledning?",
    alternativer: [
      "Dydsbegrepene gir regler, som «vær ærlig»",
      "Hun innrømmer at teorien ikke kan veilede",
      "Hun legger til nytteprinsippet som tillegg",
      "Hun viser til at loven alltid gir svaret",
    ],
    forklaring:
      "Dydsregler hentes ut av dyds- og lastebegrepene: «Vær ærlig», «Ikke vær grusom». I tillegg viser dydige personer hvordan man bør handle.",
  },

  // ───────────── DEL 5: Politisk filosofi ─────────────
  {
    id: "19-hard",
    kapittel: "19",
    sporsmal: "Et forbud mot proffboksing, også for voksne som kjenner risikoen, er et eksempel på …",
    alternativer: ["hard paternalisme", "myk paternalisme", "en anvendelse av skadeprinsippet", "positiv frihet"],
    forklaring:
      "Hard paternalisme bryter med skadeprinsippet, som bare tillater tvang for å hindre skade på andre. Myk paternalisme er å hindre noen midlertidig til de forstår risikoen.",
  },
  {
    id: "19-negativ",
    kapittel: "19",
    sporsmal: "Hva er forskjellen på negativ og positiv frihet?",
    alternativer: [
      "Negativ: frihet fra hindringer. Positiv: evner til selvbestemmelse",
      "Negativ: frihet staten gir. Positiv: frihet individet tar selv",
      "Negativ: ikke-dominans. Positiv: ikke-innblanding fra andre",
      "Negativ: frihet til å skade andre. Positiv: frihet til å hjelpe",
    ],
    forklaring:
      "Positiv frihet er de aktørinterne faktorene (kunnskap, selvrefleksjon) som gjør selvbestemmelse mulig. Både ikke-innblanding (Mill) og ikke-dominans (Kant, Wollstonecraft) er former for negativ frihet.",
  },
  {
    id: "19-skadeprinsippet",
    kapittel: "19",
    sporsmal: "Hva sier skadeprinsippet?",
    alternativer: [
      "Makt mot kompetente voksne er bare tillatt for å hindre skade på andre",
      "Staten kan bruke makt mot voksne for å hindre at de skader seg selv",
      "Staten skal hindre all skade, også den som rammer bare en selv",
      "Makt er tillatt hvis flertallet mener en handling er skadelig",
    ],
    forklaring:
      "Mills prinsipp er anti-paternalistisk: makt kan aldri brukes mot kompetente, informerte voksne for deres eget beste.",
  },
  {
    id: "19-kornhandler",
    kapittel: "19",
    sporsmal:
      "Hvorfor kan det straffes å rope «kornhandleren sulter ut de fattige» foran en sint mobb, men ikke å skrive det i en avis?",
    alternativer: [
      "Foran mobben er det oppfordring til vold",
      "Foran mobben krenker det kornhandleren",
      "I avisen er påstanden mer veldokumentert",
      "I avisen leser bare få mennesker det",
    ],
    forklaring:
      "Mill: ethvert synspunkt må kunne uttrykkes så lenge man ikke oppfordrer til vold. Krenkelse er ikke nok til å straffe.",
  },
  {
    id: "19-myk",
    kapittel: "19",
    sporsmal:
      "Helsepersonell stanser en pasient midlertidig for å sikre at pasienten forstår risikoen, men lar pasienten bestemme etterpå. Hva er dette?",
    alternativer: ["Myk paternalisme", "Hard paternalisme", "Brudd på skadeprinsippet", "Positiv frihet"],
    forklaring:
      "Myk paternalisme er forenlig med skadeprinsippet: en informert, myndig pasient har siste ord og kan si nei til behandling.",
  },
  {
    id: "19-dogmer",
    kapittel: "19",
    sporsmal: "Hva skjer med sanne meninger som aldri blir utfordret, ifølge Mill?",
    alternativer: [
      "De blir døde dogmer vi ikke kan begrunne",
      "De blir sterkere fordi ingen tviler på dem",
      "De bør beskyttes mot krenkende ytringer",
      "De er bevist og trenger ikke begrunnes",
    ],
    forklaring:
      "Det er Mills tredje argument for ytringsfrihet. De to andre: det sensurerte kan være sant, og usanne meninger kan inneholde en del av sannheten.",
  },
  {
    id: "19-conly",
    kapittel: "19",
    sporsmal: "Hva mener Sarah Conly om paternalisme?",
    alternativer: [
      "Vi er dårlige beslutningstakere, så staten bør beskytte oss",
      "All paternalisme er galt, fordi den krenker vår autonomi",
      "Bare myk paternalisme er forenlig med skadeprinsippet",
      "Staten bør bare gripe inn når andre enn en selv skades",
    ],
    forklaring:
      "Conly forsvarer hard paternalisme (forby sigaretter, begrense usunn mat og store lån), men bare med de mest hensiktsmessige tiltakene.",
  },
  {
    id: "20-dominans",
    kapittel: "20",
    sporsmal: "En slave har en snill herre som aldri blander seg inn i hva hun gjør. Er hun fri?",
    alternativer: [
      "Nei: herren kan når som helst bruke vilkårlig makt",
      "Ja: ingen hindrer henne i å gjøre det hun selv vil",
      "Ja: hun skader ingen, så skadeprinsippet er oppfylt",
      "Nei: hun mangler retten til å delta i lovgivningen",
    ],
    forklaring:
      "Etter frihet som ikke-dominans (Kant, Wollstonecraft) er det avgjørende at ingen er i posisjon til å utøve vilkårlig makt. Lover kan begrense oss og likevel gjøre oss frie.",
  },
  {
    id: "20-status",
    kapittel: "20",
    sporsmal: "Hvorfor er en slavekontrakt ugyldig ifølge en statusbasert rettighetsteori?",
    alternativer: [
      "Den bryter med rettigheter vi har i kraft av hva vi er",
      "Den gir mer lidelse enn lykke for alle som er berørt",
      "Den er i strid med hva flertallet i samfunnet mener",
      "Den er ikke skrevet ned og signert av begge parter",
    ],
    forklaring:
      "Vi har rettigheter fordi vi er vesener med evner som krever respekt, og de gjelder uansett konsekvenser. Mill (interessebasert) begrunner rettigheter med velferd.",
  },
  {
    id: "20-okin",
    kapittel: "20",
    sporsmal: "Hva kjennetegner Okins egalitære liberale feminisme?",
    alternativer: [
      "Formelle rettigheter er ikke nok; staten må motvirke kjønnsroller",
      "Staten skal ikke forskjellsbehandle, men ellers blande seg minst mulig",
      "Kjønnene er ulike, og kvinners bidrag må verdsettes høyere",
      "Kvinner bør ha flere rettigheter enn menn for å bli likestilt",
    ],
    forklaring:
      "Kjønnsroller og arbeidsdeling hjemme gir strukturelle skjevheter. Å la staten blande seg minst mulig er klassisk liberal feminisme, og å verdsette kvinners særegne bidrag er forskjellsfeminisme.",
  },
  {
    id: "20-daschner",
    kapittel: "20",
    sporsmal:
      "En politimann truet en kidnapper med tortur for å redde et barn (Daschner-saken). Hva sier teorier om naturlige rettigheter?",
    alternativer: [
      "Tortur er forbudt, selv for å oppnå et godt formål",
      "Tortur er tillatt hvis det redder flere liv enn det koster",
      "Tortur er tillatt hvis flertallet støtter det i saken",
      "Tortur er galt bare fordi det gir dårlige konsekvenser",
    ],
    forklaring:
      "Rettighetene er skranker for hvilke midler vi kan bruke for gode formål. De fungerer som trumf, i stedet for å bli veid mot andre hensyn.",
  },
  {
    id: "20-fattigdom",
    kapittel: "20",
    sporsmal: "Hvorfor er fattigdom uforenlig med frihet ifølge Wollstonecraft?",
    alternativer: [
      "De fattige blir prisgitt de rikes vilkårlige vilje",
      "Fattige har ikke råd til å stemme ved valg",
      "Fattigdom gir mindre samlet lykke i samfunnet",
      "Fattige mangler fornuft og kan ikke bestemme selv",
    ],
    forklaring:
      "Store klasseforskjeller gir dominans. Derfor har staten ifølge Kant plikt til å forsørge de fattige. Samlet lykke er et utilitaristisk argument.",
  },
  {
    id: "20-feminisme",
    kapittel: "20",
    sporsmal:
      "«Likestilling handler om at kvinners bidrag verdsettes høyere, ikke om at kvinner skal gjøre det samme som menn.» Hvilken retning er dette?",
    alternativer: ["Forskjellsfeminisme", "Likhetsfeminisme", "Klassisk liberal feminisme", "Egalitær liberal feminisme"],
    forklaring:
      "Forskjellsfeminismen mener kjønnene er grunnleggende ulike. Likhetsfeminismen mener det ikke finnes grunnleggende forskjeller, så alle skal ha samme rettigheter og muligheter.",
  },
  {
    id: "20-interesse",
    kapittel: "20",
    sporsmal: "Hvordan begrunner Mill rettigheter, i motsetning til statusbaserte teorier?",
    alternativer: [
      "Som midler for å fremme velferd og interesser",
      "Som ukrenkelige trumfer vi er født med",
      "Som uttrykk for Guds vilje med mennesket",
      "Som avtaler mellom fornuftige vesener",
    ],
    forklaring:
      "Interessebaserte (instrumentalistiske) rettigheter avhenger av empiriske forhold. Innvending: da kunne retten til rettergang settes til side hvis summariske henrettelser ga mindre vold.",
  },
  {
    id: "21-atomisme",
    kapittel: "21",
    sporsmal: "Hva kritiserer Charles Taylor med begrepet politisk atomisme?",
    alternativer: [
      "Synet at goder er individuelle og at rettigheter går foran plikter",
      "Synet at staten bør eie produksjonsmidlene på vegne av alle",
      "Synet at bare eksperter bør styre fordi de vet mest",
      "Synet at alt i samfunnet kan forklares med fysikk",
    ],
    forklaring:
      "Taylor mener vi er avhengige av samfunnet for å bli frie individer. Hans holistiske liberalisme kan begrunne at staten støtter kultur.",
  },
  {
    id: "21-tilpassede",
    kapittel: "21",
    sporsmal:
      "En kvinne som aldri har fått skolegang, sier hun er fornøyd uten. Hvorfor mener Nussbaum at tilfredshet da er et dårlig mål?",
    alternativer: [
      "Vi tilpasser ønskene våre til situasjonen vi er i",
      "Kvinnen forstår ikke hva som er sitt eget beste",
      "Utdanning er en perfekt plikt etter Kant",
      "Flertallet i landet mener utdanning er viktig",
    ],
    forklaring:
      "Tilpassede preferanser gjør tilfredshet upålitelig. Derfor er det kapabiliteter, de faktiske mulighetene til å fungere, og ikke tilfredshet som er politikkens mål.",
  },
  {
    id: "21-forskjell",
    kapittel: "21",
    sporsmal: "Samisk språkopplæring for å bevare samisk kultur er et eksempel på …",
    alternativer: ["forskjellspolitikk", "likeverdighetspolitikk", "politisk atomisme", "nøytralitetsidealet"],
    forklaring: "Forskjellspolitikk vil anerkjenne og bevare det særegne ved grupper. Likeverdighetspolitikk vil ha like rettigheter for alle.",
  },
  {
    id: "21-noytralitet",
    kapittel: "21",
    sporsmal: "Hva sier nøytralitetsidealet?",
    alternativer: [
      "Staten skal ikke favorisere noe bestemt syn på det gode liv",
      "Staten skal være nøytral i konflikter mellom andre land",
      "Staten skal behandle alle kulturer likt ved å bevare dem",
      "Staten skal ikke drive med omfordeling mellom borgerne",
    ],
    forklaring:
      "Staten skal legge til rette for at hver og en søker lykken på sin måte. Taylor og Nussbaum avviser idealet, men regner seg som liberale.",
  },
  {
    id: "21-kapabilitet",
    kapittel: "21",
    sporsmal: "Hva er politikkens mål ifølge Nussbaums kapabilitetstilnærming?",
    alternativer: [
      "Folks faktiske muligheter til å fungere",
      "Høyest mulig gjennomsnittlig tilfredshet",
      "Høyest mulig rikdom per innbygger",
      "At alle faktisk utøver alle funksjonene",
    ],
    forklaring:
      "Det er kapabiliteter, ikke funksjoner, som er målet: man kan faste eller la være å stemme. Rikdom har bare instrumentell verdi, og tilfredshet er upålitelig.",
  },
  {
    id: "21-habermas-kultur",
    kapittel: "21",
    sporsmal: "Hva er Habermas' innvending mot å bevare en kultur gjennom forskjellspolitikk?",
    alternativer: [
      "Kulturen lever bare hvis nye generasjoner frivillig velger den",
      "Kulturer bør bevares som truede arter, med strenge regler",
      "Bare majoritetskulturen har krav på statlig støtte",
      "Kulturbevaring er alltid i strid med ytringsfriheten",
    ],
    forklaring:
      "En kultur kan ikke bevares som en truet art. Den lever bare hvis nye generasjoner kritisk og frivillig gjør den til sin. Innvendingen gjelder forskjellspolitikkens konserverende effekt.",
  },
  {
    id: "22-deliberativ",
    kapittel: "22",
    sporsmal: "Hva kreves for at en beslutning skal være legitim ifølge det deliberative demokratiet (Habermas)?",
    alternativer: [
      "Alle berørte har hatt frie og like muligheter til å argumentere",
      "Et flertall av velgerne har stemt for forslaget ved valg",
      "Uavhengige eksperter har vurdert og godkjent beslutningen",
      "Beslutningen gir størst mulig samlet nytte for de berørte",
    ],
    forklaring: "«Kraften i de bedre argumenter» skal avgjøre. Valgdemokratiet summerer derimot bare preferanser.",
  },
  {
    id: "22-avpolitisering",
    kapittel: "22",
    sporsmal:
      "Et spørsmål om hvor mye natur vi skal ofre for vindkraft overlates helt til ingeniører som et «teknisk spørsmål». Hvilken fare peker dette på?",
    alternativer: ["Avpolitisering", "Direkte demokrati", "Folkesuverenitet", "Maktfordeling"],
    forklaring:
      "Genuin uenighet om verdier gjøres om til tekniske spørsmål. Tekniske eksperter kan mye om midler, men ikke nødvendigvis om mål (Goldman: ekspert på noe, ikke alt).",
  },
  {
    id: "22-parlamentarisme",
    kapittel: "22",
    sporsmal: "Hva kjennetegner negativ parlamentarisme, slik vi har i Norge?",
    alternativer: [
      "Regjeringen sitter til den felles ved et mistillitsforslag",
      "Regjeringen må godkjennes av parlamentet ved et innsettingsvedtak",
      "Folket velger regjeringen direkte ved stortingsvalget",
      "Regjeringen og parlamentet er helt uavhengige av hverandre",
    ],
    forklaring: "Ved positiv parlamentarisme må regjeringen godkjennes aktivt av parlamentet.",
  },
  {
    id: "22-juryteoremet",
    kapittel: "22",
    sporsmal: "Hva sier Condorcets juryteorem?",
    alternativer: [
      "Er hver oftere rett enn galt, har store flertall oftere rett",
      "Eksperter har alltid større sjanse for rett enn flertallet",
      "Juryer bør bestå av eksperter for å unngå feil i dommene",
      "Flertallet har rett uansett hvor mye hver enkelt vet",
    ],
    forklaring:
      "Har hver over 50 % sjanse for å ha rett, øker flertallets sjanse jo flere som deltar. Landemore bruker det for demokratiet; Brennan påpeker at det slår motsatt vei hvis folk oftere tar feil.",
  },
  {
    id: "22-brennan",
    kapittel: "22",
    sporsmal: "Hva foreslår Jason Brennan?",
    alternativer: [
      "Epistokrati, for eksempel en kompetansetest for stemmerett",
      "Borgerkonvent der tilfeldig valgte borgere lager forslag",
      "Direkte demokrati med flere folkeavstemninger",
      "Deliberasjon der alle berørte deltar på like vilkår",
    ],
    forklaring:
      "Brennan foreslår kompetansetest, ekstra vekt på stemmene til de kunnskapsrike eller et epistokratisk råd med veto. Borgerkonvent er Landemores eksempel.",
  },
  {
    id: "22-maktfordeling",
    kapittel: "22",
    sporsmal: "Hva sier maktfordelingsprinsippet?",
    alternativer: [
      "Lovgivende, utøvende og dømmende makt skal ligge hos ulike organer",
      "All legitim makt skal utgå fra folket gjennom valgte representanter",
      "Regjeringen må ha parlamentets tillit for å kunne sitte",
      "Makten skal fordeles likt mellom kommunene og staten",
    ],
    forklaring:
      "At all makt skal utgå fra folket, er folkesuverenitetsprinsippet. At regjeringen trenger parlamentets tillit, er parlamentarisme.",
  },
  {
    id: "22-goldman",
    kapittel: "22",
    sporsmal: "Hva kjennetegner en ekspert ifølge Goldman?",
    alternativer: [
      "Avansert kunnskap på et område, ikke på alt",
      "Formell utdanning på doktorgradsnivå",
      "Bred kunnskap om de fleste fagområder",
      "Erfaring med å styre politiske prosesser",
    ],
    forklaring:
      "En ekspert har avansert og holdbar kunnskap på et område og kan bruke den på nye problemer. Tekniske eksperter kan mye om midler, men ikke nødvendigvis om mål.",
  },

  // ───────────── DEL 6: Tilleggstekster ─────────────
  {
    id: "ing-klander",
    kapittel: "ingenioransvar",
    sporsmal: "Hvilken av disse er ikke en av de fire betingelsene for klanderverdighet hos van de Poel og Royakkers?",
    alternativer: [
      "At handlingen var i strid med arbeidsgiverens instruks",
      "At man har gjort noe galt (brutt en norm)",
      "At det er en kausal forbindelse mellom handlingen og skaden",
      "At man kunne forutsett følgen og handlet fritt",
    ],
    forklaring: "Betingelsene er: normbrudd, kausal forbindelse, forutsigbarhet og handlefrihet. Moralsk ansvar kan dessuten trumfe rolleansvar.",
  },
  {
    id: "ing-separatisme",
    kapittel: "ingenioransvar",
    sporsmal: "«Once the rockets go up, who cares where they come down? That's not my department.» Hvilken modell uttrykker dette?",
    alternativer: ["Separatisme", "Teknokrati", "Varsling", "Aktivt ansvar"],
    forklaring:
      "Separatisme (den tredelte modellen): politikere setter mål, ingeniører utvikler og brukere bruker. Ingeniøren har da bare ansvar for det tekniske.",
  },
  {
    id: "ing-aktivt",
    kapittel: "ingenioransvar",
    sporsmal: "En ingeniør gjennomgår designet en ekstra gang før produksjon for å unngå mulige skader. Hva slags ansvar tar hun?",
    alternativer: ["Aktivt ansvar", "Passivt ansvar", "Klanderverdighet", "Rolleansvar alene"],
    forklaring:
      "Aktivt ansvar er fremoverskuende (før noe skjer). Passivt ansvar er tilbakeskuende: å redegjøre for og eventuelt klandres for noe som har gått galt.",
  },
  {
    id: "ing-teknokrati",
    kapittel: "ingenioransvar",
    sporsmal: "Hva er hovedinnvendingen mot teknokrati?",
    alternativer: [
      "Det er paternalistisk og udemokratisk",
      "Ingeniører har for lite teknisk kunnskap",
      "Det fører alltid til dårligere teknologi",
      "Det gir ingeniørene for lite ansvar",
    ],
    forklaring:
      "I teknokratiet tar ingeniører politiske beslutninger. Det gir dem ansvar og kanskje bedre beslutninger, men flytter makt bort fra demokratiske organer.",
  },
  {
    id: "ing-varsling",
    kapittel: "ingenioransvar",
    sporsmal: "Hvorfor bør ikke varsling være den eneste mekanismen for ingeniørers ansvar?",
    alternativer: [
      "Det har høy personlig kostnad og kan skade tilliten",
      "Varsling er ulovlig i de fleste land, også i Norge",
      "Varsling gjelder bare saker som angår miljøet",
      "Ingeniører har ikke rolleansvar for sikkerhet",
    ],
    forklaring:
      "Varsling er en mellomposisjon: ingeniøren aksepterer en underordnet rolle, men varsler når liv og helse står på spill. Det er viktig, men bør ikke være eneste mekanisme.",
  },
  {
    id: "ing-challenger",
    kapittel: "ingenioransvar",
    sporsmal: "Hva gjorde ingeniøren Boisjoly før Challenger-ulykken i 1986, slik forelesningen fremstiller det?",
    alternativer: [
      "Advarte mot risikoen før oppskytingen",
      "Tok beslutningen om å skyte opp romfergen",
      "Hadde konstruert feilen med vilje",
      "Satte de politiske målene for NASA",
    ],
    forklaring:
      "Challenger brukes til å diskutere ansvarsmodeller: ingeniørene hadde advart, men ledelsen bestemte. Det reiser spørsmål om separatisme og varsling.",
  },
  {
    id: "miljo-allmenning",
    kapittel: "miljoetikk",
    sporsmal: "Hver fisker tjener på å fiske litt mer, men til sammen fisker de bestanden tom. Hva kalles dette?",
    alternativer: ["Allmenningens tragedie", "Den usynlige hånd", "Diskontering", "Grønnvasking"],
    forklaring: "Hardin: det er ikke rasjonelt for én å moderere seg så lenge ikke alle gjør det. Løsningen er regulering.",
  },
  {
    id: "miljo-oko",
    kapittel: "miljoetikk",
    sporsmal: "Hvilket syn mener at en elv eller et økosystem som helhet har egenverdi?",
    alternativer: ["Økosentrisme", "Biosentrisme", "Antroposentrisme", "Utilitarisme"],
    forklaring:
      "Økosentrismen (Leopold) er holistisk. Biosentrismen gir egenverdi til alle levende individer, men ikke til ikke-levende deler.",
  },
  {
    id: "miljo-haand",
    kapittel: "miljoetikk",
    sporsmal: "Hva er hovedproblemet med «den usynlige hånd» som modell for miljøet?",
    alternativer: [
      "Den tar ikke hensyn til eksternaliteter som forurensning",
      "Den gir for høye priser og for dårlige produkter",
      "Den forutsetter at produsentene er uselviske",
      "Den krever global regulering av alle markeder",
    ],
    forklaring:
      "Adam Smith: konkurranse i et fritt marked gir best mulige produkter til lavest pris, selv når alle handler ut fra egeninteresse. Men utilsiktede bivirkninger som rammer andre, kommer ikke med.",
  },
  {
    id: "miljo-antropo",
    kapittel: "miljoetikk",
    sporsmal: "Hvilket syn mener at bare mennesker har egenverdi, og at naturen har instrumentell verdi for oss?",
    alternativer: ["Antroposentrisme", "Biosentrisme", "Økosentrisme", "Grønn filosofi"],
    forklaring:
      "Antroposentrisme finnes hos Aristoteles, Kant og i kristendommen. Utilitarister som tar med alle følende vesener (Bentham, Singer), er et delvis unntak.",
  },
  {
    id: "miljo-tekno",
    kapittel: "miljoetikk",
    sporsmal: "«Alle miljøproblemer kan løses med ny teknologi.» Hvilken tenkemåte uttrykker dette?",
    alternativer: ["Tekno-tenkning", "Grønn filosofi", "Økosentrisme", "Føre-var-prinsippet"],
    forklaring:
      "Tekno-tenkning ser naturen som en maskin vi kan kontrollere. Grønn filosofi vektlegger ydmykhet og respekt. Ingeniører kan forene begge.",
  },
  {
    id: "miljo-eksternalitet",
    kapittel: "miljoetikk",
    sporsmal: "En fabrikk slipper ut avfall i en elv, og fiskerne nedstrøms taper inntekt. Hva kalles dette i økonomisk forstand?",
    alternativer: ["En negativ eksternalitet", "Allmenningens tragedie", "Den usynlige hånd", "Grønnvasking"],
    forklaring:
      "En eksternalitet er en utilsiktet bivirkning av økonomisk aktivitet som rammer andre. Allmenningens tragedie gjelder mange brukere av én felles ressurs.",
  },
  {
    id: "baer-svak",
    kapittel: "baerekraft",
    sporsmal:
      "En kommune godtar å bygge ned et viktig naturområde fordi de økonomiske gevinstene er store. Hvilken bærekraftforståelse er dette?",
    alternativer: ["Svak bærekraft", "Sterk bærekraft", "Føre-var-prinsippet", "Økosentrisme"],
    forklaring: "Svak bærekraft lar miljøet «veksles» mot økonomiske og sosiale gevinster. Sterk bærekraft gir miljøet forrang.",
  },
  {
    id: "baer-forevar",
    kapittel: "baerekraft",
    sporsmal: "Hva sier føre-var-prinsippet?",
    alternativer: [
      "Ved fare for alvorlig skade ligger bevisbyrden på utbyggeren",
      "Ingen handlinger med risiko for miljøskade er tillatt",
      "Man bør vente til forskerne er sikre på at skaden vil skje",
      "Fremtidig skade skal regnes om til nåverdi før man beslutter",
    ],
    forklaring:
      "Kan en handling gi alvorlig eller uopprettelig skade, må den som vil gjennomføre den vise at det er trygt. Prinsippet ligger mellom sterk og svak bærekraft: det forbyr ikke all risiko, men snur bevisbyrden.",
  },
  {
    id: "baer-brundtland",
    kapittel: "baerekraft",
    sporsmal: "Hvordan definerte Brundtlandkommisjonen (1987) bærekraftig utvikling?",
    alternativer: [
      "Å møte dagens behov uten å ødelegge fremtidens muligheter",
      "Å sikre at miljøet alltid har forrang foran økonomiske hensyn",
      "Å maksimere økonomisk vekst så lenge utslippene går ned",
      "Å bevare all natur slik den var før industrialiseringen",
    ],
    forklaring:
      "«En utvikling som møter dagens behov uten å ødelegge fremtidige generasjoners evne til å tilfredsstille sine behov.» At miljøet alltid har forrang, er sterk bærekraft.",
  },
  {
    id: "baer-tbl",
    kapittel: "baerekraft",
    sporsmal: "Hva er en innvending mot den triple bunnlinja?",
    alternativer: [
      "Den sier ikke hvilken bunnlinje som veier tyngst",
      "Den tar bare hensyn til det økonomiske resultatet",
      "Den gjelder bare for offentlige virksomheter",
      "Den krever at all natur får en markedspris",
    ],
    forklaring:
      "Bedrifter skal måles på miljø, sosiale forhold og økonomi (people, planet, profit). Men den sier ikke hva som gjelder når de kolliderer, og åpner for grønnvasking.",
  },
  {
    id: "baer-dimensjoner",
    kapittel: "baerekraft",
    sporsmal: "Hva er de tre dimensjonene i bærekraft?",
    alternativer: [
      "Miljø, økonomi og sosiale forhold",
      "Miljø, teknologi og politikk",
      "Økonomi, helse og utdanning",
      "Klima, natur og biologisk mangfold",
    ],
    forklaring: "Dimensjonene går igjen i FNs 17 bærekraftsmål. Spørsmålet er hva som skjer når de kolliderer: svak eller sterk bærekraft.",
  },
  {
    id: "baer-gronnvasking",
    kapittel: "baerekraft",
    sporsmal:
      "Et selskap reklamerer med vindmøller, men bare en liten brøkdel av investeringene går til fornybar energi. Hva kalles dette?",
    alternativer: ["Grønnvasking", "Svak bærekraft", "Den triple bunnlinja", "Føre-var-prinsippet"],
    forklaring: "Grønnvasking er å fremstille seg som mer miljøvennlig enn man er. Den triple bunnlinja kritiseres for å åpne for det.",
  },
  {
    id: "fjell-diskontering",
    kapittel: "fjelland",
    sporsmal: "Hvorfor kritiserer Fjelland bruken av diskontering i nytte-kostnadsanalyser?",
    alternativer: [
      "Fremtidige skader veier lite, så det lønner seg å utsette kostnader",
      "Den gjør fremtidige gevinster altfor store i forhold til dagens",
      "Den tar ikke hensyn til verdier som kan uttrykkes i penger",
      "Den bygger ikke på utilitarisme, men på pliktetikk",
    ],
    forklaring:
      "Med 5 % rente er 100 kr om 45 år bare verdt ca. 11 kr i dag. Det oppmuntrer til å ta gevinsten nå og skyve kostnaden fremover. Hans Jonas: vi har ansvar også for dem som ikke er født ennå.",
  },
  {
    id: "fjell-gronn-revolusjon",
    kapittel: "fjelland",
    sporsmal:
      "Den grønne revolusjonen ga større avlinger, men gevinsten ble skjevt fordelt. Hva skal eksempelet vise?",
    alternativer: [
      "Teknologisk fremskritt er ikke alltid sosialt fremskritt",
      "Teknologien bestemmer hvordan samfunnet organiseres",
      "Landbruksteknologi har ingen positive virkninger",
      "Fremtidige generasjoner må få større avlinger",
    ],
    forklaring:
      "Bedre folkehelse skyldes også ernæring, hygiene og levekår, ikke bare medisin. Teknologiske fremskritt må vurderes etter hvem de faktisk kommer til gode.",
  },
  {
    id: "fjell-verdi",
    kapittel: "fjelland",
    sporsmal: "Skogens tømmerverdi er et eksempel på …",
    alternativer: ["instrumentell verdi", "naturens egenverdi", "nåverdi etter diskontering", "sosialt fremskritt"],
    forklaring: "Instrumentell verdi er verdi som middel til noe annet. Egenverdi er verdi i seg selv.",
  },
  {
    id: "fjell-jonas",
    kapittel: "fjelland",
    sporsmal: "Hva sier Hans Jonas' ansvarsetikk?",
    alternativer: [
      "Vi har ansvar også for mennesker som ikke er født ennå",
      "Vi har bare ansvar for følger vi kan forutse med sikkerhet",
      "Ansvaret ligger hos politikerne, ikke hos forskerne",
      "Fremtidige generasjoner må selv løse sine problemer",
    ],
    forklaring:
      "Teknologien gir handlingene våre globale og langvarige følger, og utviklingen må ikke true menneskehetens fremtid.",
  },
  {
    id: "fjell-nka",
    kapittel: "fjelland",
    sporsmal: "Hva er en hovedutfordring ved nytte-kostnadsanalyser?",
    alternativer: [
      "Ikke alt kan måles i penger",
      "De tar ikke hensyn til nytte",
      "De er basert på pliktetikk",
      "De ser bare på én konsekvens",
    ],
    forklaring:
      "Analysen er utilitaristisk i grunnen: definer problemet, finn alternativer, kartlegg og verdsett konsekvenser. Naturverdier og økosystemtjenester er vanskelige å prissette.",
  },
  {
    id: "fjell-kontroll",
    kapittel: "fjelland",
    sporsmal: "Hva mener Fjelland om teknologisk determinisme?",
    alternativer: [
      "Teknologien stiller krav, men bestemmer ikke hele samfunnet",
      "Teknologien bestemmer fullt ut hvordan samfunnet organiseres",
      "Teknologien er nøytral og stiller ingen krav til oss",
      "Teknologien kan bare frigjøre, aldri disiplinere",
    ],
    forklaring:
      "Marx: teknologi kan frigjøre, men også disiplinere og utnytte. Engels: industri krever underordning. Fjelland avviser likevel at teknologien bestemmer alt.",
  },
];
