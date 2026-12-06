// Sentrale personer per kapittel, hentet fra kapittelteksten i kapitler.ts.
// Rene eksempler (politikere i debattekster, enkeltforskere i case) er utelatt.
import { finnKapittel, kapitler, ordliste, type Begrep } from "./kapitler";
import type { QuizSporsmal } from "./quiz";

// [navn, levetid ("" hvis ukjent), hva personen mener i akkurat dette kapitlet]
export type Person = [navn: string, ar: string, mener: string];

export const personer: Record<string, Person[]> = {
  "1": [
    ["John Stuart Mill", "1806–1873", "Offentlig debatt er et kunnskapssøkende samarbeid. Oppfatninger man ikke kan argumentere for, er en form for overtro."],
    ["Jürgen Habermas", "f. 1929", "En åpen, konsensussøkende debatt der alle deltar som likeverdige og argumenterer saklig, er en forutsetning for at politiske beslutninger er legitime."],
    ["Harry Frankfurt", "1929–2023", "Bullshit er å være likegyldig til om det man sier er riktig eller relevant. Verre enn løgn: løgneren utnytter debattnormene, bullshit undergraver dem."],
  ],
  "4": [
    ["Knut Erik Tranøy", "1918–2008", "Vitenskap er systematisk og sosialt organisert søken etter, produksjon av og formidling av kunnskap og innsikt."],
    ["Michael Polanyi", "1891–1976", "Taus kunnskap: vi har kunnskap vi ikke fullt kan sette ord på."],
    ["Richard Feynman", "1918–1988", "Det første prinsippet er at du ikke skal lure deg selv, og du er den letteste å lure. Derfor trenger vitenskapen metoder som motvirker bias."],
    ["Vilhelm av Ockham", "ca. 1287–1347", "Ockhams barberkniv: blant ellers like gode hypoteser bør vi (kanskje) velge den enkleste. Boken er forsiktig med dette kriteriet."],
  ],
  "6": [
    ["Karl Popper", "1902–1994", "Falsifiserbarhet skiller vitenskap fra pseudovitenskap. Hypoteser blir aldri bekreftet, bare falsifisert eller korroborert, så vitenskapen trenger ikke induksjon. Psykoanalysen passer med alt og er pseudovitenskap; relativitetsteorien tok en risiko."],
    ["David Hume", "1711–1776", "Induksjonsproblemet: vi mangler et prinsipielt skille mellom gode og dårlige induktive slutninger."],
    ["Willard Van Orman Quine", "1908–2000", "Quine–Duhem-tesen: hypoteser testes aldri alene, men sammen med hjelpehypoteser. Slår prediksjonen feil, vet vi bare at minst én antakelse er gal. Rammer Poppers falsifikasjonisme."],
    ["Pierre Duhem", "1861–1916", "Quine–Duhem-tesen (se Quine): en mislykket prediksjon sier ikke hvilken av antakelsene som er gal."],
  ],
  "7": [
    ["Elliott Sober", "f. 1948", "Overraskelsesprinsippet: en observasjon bekrefter en hypotese i den grad den er forventet hvis hypotesen er sann, og overraskende hvis den er usann."],
    ["Sandra Harding", "f. 1935", "Troen på en nøytral vitenskap uten ståsted er en myte og kan hindre fremskritt. At bekreftelse avhenger av bakgrunnskunnskap, er derfor ikke noe problem i seg selv."],
    ["Deborah Mayo", "f. 1951", "Neo-popperianer: hvis bekreftelse avhenger av aktørenes bakgrunnskunnskap, undergraves objektiviteten. Evidens er evidens fordi testene følger god praksis."],
    ["Steven Epstein", "", "AIDS-aktivister viser at ekspertise også finnes utenfor akademia."],
  ],
  "8": [
    ["Robert K. Merton", "1910–2003", "Vitenskapen bygger på sosiale normer, KUDOS: kommunisme, universalisme, desinteresse og organisert skeptisisme."],
    ["Ian Hacking", "1936–2023", "Interaktive slag: kategorier om mennesker (som psykiatriske diagnoser) påvirker dem som blir kategorisert."],
    ["Donna Haraway", "f. 1944", "Situert kunnskap: hva vi vet, avhenger av sosiale posisjoner og erfaringene til dem som har kunnskapen."],
    ["Sandra Harding", "f. 1935", "Standpunktepistemologi: marginaliserte grupper må forholde seg til både sitt eget og det dominerende perspektivet, og kan derfor ha epistemologiske fordeler. Upartiskhet er en myte."],
    ["Helen Longino", "f. 1944", "Objektivitet er et kollektivt prosjekt: fora for kritikk, at kritikk tas opp, felles standarder og likhet mellom epistemologiske samfunn. I motsetning til Merton er desinteresse ikke med."],
    ["Vannevar Bush", "1890–1974", "En samfunnskontrakt der vitenskapen selv avgjør hvilke spørsmål som er gode, og er apolitisk. Boken kaller dette en illusjon."],
  ],
  "9": [
    ["Thomas Kuhn", "1922–1996", "Forskning skjer innenfor paradigmer: normalvitenskap, anomalier, krise og revolusjon. Observasjoner er teoriavhengige og paradigmer delvis inkommensurable. Mot Popper: normalvitenskap krever at rammeverket ikke utfordres. Avviste selv relativisme."],
    ["Imre Lakatos", "1922–1974", "Det finnes ofte flere konkurrerende forskningsprogrammer samtidig, ikke ett paradigme om gangen."],
    ["Peter Galison", "f. 1955", "Teorier, metoder og begreper endres ikke samtidig, slik Kuhns revolusjoner antyder."],
    ["Nancy Nersessian", "", "Forskere justerer stadig antakelser og rammer; endring skjer gradvis, ikke bare i revolusjoner."],
    ["Bruno Latour", "1947–2022", "Laboratory Life (med Woolgar) kan leses konstruktivistisk: konsensus ga hormonet TRF sin struktur."],
    ["Steve Woolgar", "f. 1950", "Medforfatter av Laboratory Life (se Latour): fakta som produkt av sosiale prosesser."],
    ["Michel Foucault", "1926–1984", "Kategoriene våre kan forme selve fenomenene, f.eks. galskap."],
    ["Ian Hacking", "1936–2023", "Skill fenomenet fra teorien om det: det er forståelsen av kvinnelige flyktninger som er sosialt konstruert, ikke flyktningene."],
    ["Sandra Harding", "f. 1935", "Relativismen gjør feil umulig og er en form for dogmatisme. Da finnes det heller ingen grunn til å lytte til marginaliserte grupper."],
    ["Alfred Wegener", "1880–1930", "Eksempel mot underdogmyten: kontinentaldriften ble tatt på alvor, men manglet en mekanisme frem til platetektonikken."],
  ],
  "10": [
    ["Rudolf Carnap", "1891–1970", "Enhetsvitenskap: vitenskapenes resultater kan i prinsippet reduseres til én disiplin."],
    ["Nancy Cartwright", "f. 1944", "Mot reduksjonisme og hierarki: virkeligheten har ingen fundamental, enhetlig orden, og selv fysikkens lover er bare universelle i idealisert forstand."],
    ["John Dupré", "f. 1952", "Som Cartwright: vitenskapelig pluralisme, ingen enhetlig orden å redusere alt til."],
  ],
  "11": [
    ["Aristoteles", "384–322 f.Kr.", "Teleologisk natursyn: forandringer forklares ut fra målet (telos) de realiserer. En ting er en enhet av form og stoff, og sjel og kropp er to aspekter ved én levende ting."],
    ["Galileo Galilei", "1564–1642", "Mekanistisk natursyn: naturen er materie i bevegelse etter universelle, matematiske lover. Fysikken blir kvantitativ og eksperimentell."],
    ["René Descartes", "1596–1650", "Mekanistisk natursyn: naturen (også kroppen) er en maskin av materie i bevegelse."],
    ["Isaac Newton", "1643–1727", "Det som må forklares, er endring i bevegelsestilstand (treghet), ikke forandring som sådan. Samme lover gjelder på jorda og i himmelen."],
    ["Charles Darwin", "1809–1882", "Arter utvikler seg ved naturlig utvalg, uten formål. Forskjellen på mennesker og dyr er en gradsforskjell, så mennesket kan ikke plasseres øverst i et verdihierarki."],
    ["Albert Einstein", "1879–1955", "Relativitetsteorien: lyshastigheten er lik for alle, masse og energi henger sammen (E = mc²), og romtiden krummes av masse. Bryter med det mekanistiske synet."],
    ["Mary Midgley", "1919–2018", "Liv kan ikke forklares fullt ut mekanistisk; vi trenger også funksjoner, hensikter og atferd. Naturen er et «felles hjem» med egenverdi."],
    ["Martha Nussbaum", "f. 1947", "Dyr og mennesker er ikke bare maskiner, men selektive organismer som tolker omgivelsene og strekker seg mot mål. Det bør endre hvordan vi behandler dyr."],
    ["Lori Gruen", "", "Omsorg for naturen gir den egenverdi, ikke bare nytteverdi."],
  ],
  "12": [
    ["René Descartes", "1596–1650", "Substansdualisme: kroppen er utstrakt (res extensa), sinnet tenkende (res cogitans). Jeg kan tvile på kroppen, men ikke på at jeg tenker: «jeg tenker, altså er jeg»."],
    ["Elisabeth av Böhmen", "1618–1680", "Interaksjonsproblemet: bare utstrakte ting kan påvirke hverandre, så hvordan kan et ikke-utstrakt sinn bevege kroppen? Mente selv at sinnet også er materielt."],
    ["Thomas Hobbes", "1588–1679", "Kompatibilisme: frihet er å kunne gjøre det man ønsker uten hindringer, selv om ønskene er bestemt (møllen som flyr mot lyset)."],
    ["Demokrit", "ca. 460–370 f.Kr.", "Tidlig fysikalist: «alt er atom og tomrom»."],
    ["Patricia Churchland", "f. 1943", "Identitetsteori: «Sinnet er hva hjernen gjør». Støttes av lesjonsstudier."],
    ["Hilary Putnam", "1926–2016", "Multippel realisering: samme mentale tilstand kan realiseres av ulike fysiske prosesser (marsboere). Mot identitetsteorien."],
    ["Andy Clark", "f. 1957", "Utvidet sinn (med Chalmers): Ottos notatbok har samme funksjon som Ingas hukommelse og er derfor del av sinnet hans."],
    ["David Chalmers", "f. 1966", "Utvidet sinn (med Clark). Formulerte også det vanskelige bevissthetsproblemet: forklaringsgapet mellom første- og tredjepersonsperspektivet."],
    ["Donna Haraway", "f. 1944", "Kyborgen, en hybrid av maskin og organisme. Teorien om utvidet sinn bygger på den."],
    ["Alan Turing", "1912–1954", "Turingtesten: kan en maskin lure en testperson til å tro at den er et menneske? Passer med maskinfunksjonalismen."],
    ["John Searle", "1932–2025", "Det kinesiske rommet: å følge regler for symboler (syntaks) er ikke å forstå (semantikk). Sterk KI er umulig. Er selv fysikalist: forståelse krever riktig biologisk grunnlag. Mot funksjonalismen."],
    ["Frank Jackson", "f. 1943", "Kunnskapsargumentet: Mary kjenner alle fysiske fakta om fargesyn, men lærer noe nytt når hun ser rødt. Altså er ikke alle fakta fysiske."],
    ["Thomas Nagel", "f. 1937", "Hvordan noe oppleves fra innsiden (førsteperson), fanges ikke av en ytre beskrivelse (tredjeperson): det vanskelige bevissthetsproblemet."],
    ["Susan Hurley", "1954–2007", "Enaktivisme (med O'Regan og Noë): sinnet skapes gjennom kroppslig samhandling med omgivelsene, og persepsjon og handling henger sammen."],
    ["Alva Noë", "f. 1964", "Enaktivisme: subjektiv erfaring er «noe vi gjør», praktisk kroppslig kunnskap. Mary manglet denne kunnskapen."],
    ["Rodney Brooks", "f. 1954", "Robotene hans navigerer med kroppslige evner i stedet for ferdigprogrammerte kart. Brukes som støtte for enaktivismen."],
    ["Edmund Husserl", "1859–1938", "Fenomenologi: subjektiv erfaring er en grunnleggende kunnskapskilde og kommer før vitenskapen."],
    ["Maurice Merleau-Ponty", "1908–1961", "Fenomenologi: verken det mentale eller det fysiske har forrang. Kropp/sinn blir et kropp/kropp-problem: vanekroppen («jeg kan») og nå-kroppen."],
    ["Jennifer McWeeny", "", "Fysikalismen antar feilaktig at sinnet er likt hos alle."],
    ["Simone de Beauvoir", "1908–1986", "Jenter utvikler en dobbel bevissthet: de ser seg selv både som subjekt og som objekt for andres blikk."],
    ["Iris Marion Young", "1949–2006", "«Throwing like a Girl»: kvinners kroppslige «jeg kan» svekkes til «jeg kan ikke» på grunn av sosial objektivering, ikke biologi."],
    ["Sara Ahmed", "f. 1969", "Å bryte med heteronormen gir en kroppslig følelse av å ikke passe inn."],
  ],
  "13": [
    ["Joseph Pitt", "", "Instrumentalisme: teknologi er verdinøytrale verktøy, og vi styrer utviklingen med politiske, etiske, juridiske og økonomiske virkemidler."],
    ["Martin Heidegger", "1889–1976", "Dystopisk determinisme: moderne teknologi får oss til å se alt som ressurser. Vannkraftverket «overmanner» elva."],
    ["Karl Marx", "1818–1883", "Optimistisk determinisme: teknologien former økonomien og dermed hele samfunnet. I arbeidernes hender kan den frigjøre."],
    ["Karl Jaspers", "1883–1969", "Industriell masseproduksjon gir forbrukersamfunn og fremmedgjøring."],
    ["Don Ihde", "1934–2024", "Relasjonelt teknologisyn: vi former teknologien, og den former oss og forholdet vårt til verden."],
    ["Peter-Paul Verbeek", "f. 1970", "Relasjonelt syn: vi kan ikke si noe generelt om teknologi; hver teknologi må undersøkes i sin kontekst."],
    ["Bruno Latour", "1947–2022", "Relasjonelt syn: avviser det skarpe skillet mellom menneske og teknologi."],
    ["Karen Barad", "f. 1956", "Relasjonelt syn: avviser det skarpe skillet mellom menneske og teknologi."],
    ["Donna Haraway", "f. 1944", "Kyborg: skillet mellom det menneskelige og det teknologiske er ubestemmelig. Vi er kyborger selv om vi er 100 % biologiske."],
    ["Arnold Gehlen", "1904–1976", "Uten teknologi hadde vi ikke overlevd. Teknologi forsterker, avlaster og erstatter evnene våre."],
    ["Bernard Stiegler", "1952–2020", "Det er ikke mennesket som har funnet opp teknologien, men omvendt. Vi drives mer av teknologisk enn biologisk evolusjon."],
    ["Platon", "ca. 427–347 f.Kr.", "I Faidros frykter kong Thamus at skriften vil svekke hukommelsen. Eksempel på skråplansargument og på å bedømme morgendagens teknologi med dagens verdier."],
    ["Sherry Turkle", "f. 1948", "Sosiale medier gir vennskap uten friksjon, men det er en illusjon; som med tobakk ser vi skadene først senere."],
    ["Tsjalling Swierstra", "", "Vi kan ikke bedømme fremtidig teknologi sikkert, men realistiske fremtidsscenarioer hjelper oss å diskutere hva vi vil med den."],
    ["Langdon Winner", "f. 1944", "«Technologies have politics»: Robert Moses' lave broer holdt bussene, og dermed fattige og fargede, borte fra Jones Beach. Teknologi er verdiladet."],
    ["David Collingridge", "1945–2005", "Sosiotekniske nettverk gir gjensidig avhengighet som gjør teknologi vanskelig å regulere når den først er etablert."],
    ["Mark Coeckelbergh", "f. 1975", "KI er informasjonsteknologi som utfører regelstyrte oppgaver; reglene kan være programmert eller lært gjennom maskinlæring."],
    ["Alva Noë", "f. 1964", "KI er regelstyrt informasjonsbehandling: en klokke holder tiden, men vet ikke hva klokken er."],
  ],
  "14": [
    ["David Hume", "1711–1776", "Er/bør-skillet («Humes lov»): vi kan ikke slutte bare fra hva som er, til hva som bør være."],
    ["Richard M. Hare", "1919–2002", "Kalte skillet «Humes lov». Den naturalistiske feilslutningen: å vise til noe deskriptivt (at noe er nytelsesfullt) for å vise at det er godt."],
    ["Alasdair MacIntyre", "1929–2025", "Skillet er ikke vanntett: for ting med en funksjon følger vurderinger av beskrivelser. En klokke som går feil, er ingen god klokke."],
    ["Philippa Foot", "1920–2010", "Mot og andre dyder setter oss i stand til å leve godt, slik øyne og hender gjør. Mot et skarpt er/bør-skille."],
    ["Thrasymachos", "400-tallet f.Kr.", "Eksempel på moralsk nihilisme i Platons Staten: rettferdighet er bare det som tjener den sterkeste."],
  ],
  "16": [
    ["Jeremy Bentham", "1748–1832", "Lykke er nytelse og fravær av smerte; et enkelt spill er like mye verdt som poesi. Alle som kan lide, har moralsk status. En intensjon er god hvis de forventede konsekvensene er gode. Historisk progressiv."],
    ["John Stuart Mill", "1806–1873", "Kvalitativt skille: avanserte gleder er bedre enn enkle, fordi de som har prøvd begge, foretrekker de avanserte. Mot Bentham."],
    ["Richard M. Hare", "1919–2002", "Preferanseutilitarisme: det gode er at preferanser oppfylles, ikke nødvendigvis lykke."],
    ["Peter Singer", "f. 1946", "Artssjåvinisme er sammenlignbart med rasisme, og industrielt landbruk er galt. Utilitarismen krever mye, men vi handler faktisk galt når vi ikke hjelper. Kontroversielt: kan være tillatt å drepe nyfødte med svært alvorlige funksjonsnedsettelser."],
    ["Cora Diamond", "f. 1937", "Vi spiser ikke mennesker selv om det ikke gir ubehag. Menneskets særstilling handler om mer enn evnen til å lide. Mot Singer."],
    ["Michael Sandel", "f. 1953", "Brannen i fertilitetsklinikken: vi ville reddet ett barn fremfor mange embryoer. Viser at potensial er et vanskelig kriterium for moralsk status."],
    ["Harriet Taylor Mill", "1807–1858", "Likestilling gir bedre ressursbruk: la alle yrker være åpne for alle."],
    ["Thomas Nagel", "f. 1937", "Moralsk flaks: faktiske konsekvenser som skyldes flaks, påvirker hvor mye vi klandrer noen."],
    ["Shelly Kagan", "f. 1956", "Kollektive handlingsproblemer: en liten risiko for å utløse stor skade er nok til at din handling teller."],
    ["Julia Nefsky", "", "Mot Kagan: det er kanskje ikke engang en liten risiko, så utilitarismen sliter med kollektive handlingsproblemer."],
  ],
  "17": [
    ["Immanuel Kant", "1724–1804", "Det kategoriske imperativ (universalitets- og humanitetsformuleringen). Moralen grunnes i fornuft og autonomi; det rette har forrang over det gode. Bare fornuftsvesener har moralsk status; dyr bare indirekte."],
    ["Christine Korsgaard", "f. 1952", "Kants teori kan utvides til å gi dyr moralsk status."],
  ],
  "18": [
    ["Aristoteles", "384–322 f.Kr.", "Dydsetikkens grunnlegger: dyder, praktisk fornuft (fronesis) og eudaimonia, det gode, blomstrende livet."],
    ["Elizabeth Anscombe", "1919–2001", "Utilitarisme og pliktetikk mangler grunnlag for sine allmenne prinsipper. Vi bør gå tilbake til Aristoteles og spørre hva mennesker trenger for å leve godt."],
    ["Philippa Foot", "1920–2010", "Benekter et skarpt er/bør-skille: noe kan være bedre eller verre som ulv eller plante, og mot, klokskap og ærlighet trenger mennesker for å fungere godt."],
    ["Bernard Williams", "1929–2003", "Mot kravet om upartiskhet: mannen som lurer på om det er tillatt å redde kona fremfor en fremmed, har «en tanke for mye»."],
    ["Rosalind Hursthouse", "f. 1943", "Dydsregler («vær ærlig») gjør dydsetikken handlingsveiledende: rett handling er det en dydig person typisk ville gjort. Bruker dydsetikk i dyreetikk."],
    ["Anne-Marie Christensen", "", "At forståelsen av dydene varierer mellom kulturer, betyr ikke at dydene selv er relative."],
    ["Martha Nussbaum", "f. 1947", "Dydene er ikke relative. Dydsetikk kan veilede staten: den skal legge til rette for at borgerne kan utvikle seg og leve gode liv."],
  ],
  "19": [
    ["John Stuart Mill", "1806–1873", "Skadeprinsippet: makt mot kompetente, informerte voksne er bare tillatt for å hindre skade på andre. Forsvarer ytrings- og livsstilsfrihet med en utilitaristisk begrunnelse. Avviser likevel slavekontrakter."],
    ["Sarah Conly", "", "Forsvarer hard paternalisme: vi er dårlige beslutningstakere, så staten bør beskytte oss mot oss selv, men bare med de mest hensiktsmessige tiltakene. Mot Mill."],
  ],
  "20": [
    ["Immanuel Kant", "1724–1804", "Frihet som ikke-dominans: en handling er rett hvis enhvers frihet kan bestå sammen med alles frihet etter en allmenn lov. Krever demokrati, og staten har plikt til å forsørge de fattige."],
    ["Mary Wollstonecraft", "1759–1797", "Frihet som ikke-dominans: fattigdom gjør de fattige prisgitt de rike. Kvinner har samme fornuft som menn; det er oppdragelsen som holder dem nede. Mente likevel at kvinner har en morsplikt."],
    ["John Stuart Mill", "1806–1873", "Instrumentelt syn: rettigheter er midler for å fremme velferd, og frihet er ikke-innblanding. Kritiseres for at rettighetene blir empirisk betinget og for svake."],
    ["Susan Moller Okin", "1946–2004", "Egalitær liberal feminisme: like formelle rettigheter er ikke nok. Kjønn bør bli like irrelevant som øyefarge (lik permisjon, delt lønn mellom ektefeller)."],
    ["Frances Kamm", "f. 1948", "Statusbasert rettighetsteori: ytringsfrihet er den eneste passende måten å behandle personer med egne meninger på."],
    ["Thomas Nagel", "f. 1937", "Statusbasert: forbud mot hatytringer er en urett mot oss alle, fordi det ikke respekterer at voksne kan gjøre seg opp egne meninger. Mener (med Murphy) at omfordeling ikke krenker eiendomsretten."],
    ["Robert Nozick", "1938–2002", "Naturlige rettigheter, men omfordeling krenker eiendomsretten. Viser at rettighetsteoretikerne er uenige seg imellom."],
  ],
  "21": [
    ["Aristoteles", "384–322 f.Kr.", "Mennesket er et politisk dyr som bare kan realisere seg i fellesskap."],
    ["Charles Taylor", "f. 1931", "Mot politisk atomisme: samfunnet gir oss muligheten til å søke det gode, så plikter overfor fellesskapet er like grunnleggende som rettigheter. Forsvarer forskjellspolitikk (Quebec), men aldri krenking av grunnleggende rettigheter."],
    ["John Locke", "1632–1704", "Taylor knytter atomismen til Locke: staten er et nyttig redskap, og politiske plikter krever samtykke."],
    ["Martha Nussbaum", "f. 1947", "Kapabilitetstilnærmingen: staten må sikre alle et minimum av ti kapabiliteter. Mot rikdom og gjennomsnittlig tilfredshet som mål på livskvalitet (tilpassede preferanser)."],
    ["Amartya Sen", "f. 1933", "Kapabilitetstilnærmingen: det som teller, er hva folk faktisk er i stand til å gjøre og være."],
    ["Kwame Anthony Appiah", "f. 1954", "Forskjellspolitikk kan virke konserverende: barnas selvbestemmelse må gå foran foreldrenes ønske om arrangert ekteskap."],
    ["Jürgen Habermas", "f. 1929", "En kultur kan ikke bevares som en truet art; den lever bare hvis nye generasjoner kritisk og frivillig gjør den til sin."],
    ["Seyla Benhabib", "f. 1950", "Forskjellspolitikk mangler kriterier for når kultur kan trumfe likestilling (Indian Act fratok kvinner rettigheter, men ikke menn)."],
    ["Iris Marion Young", "1949–2006", "Forskjellspolitikk: reserverte seter for undertrykte grupper."],
  ],
  "22": [
    ["Montesquieu", "1689–1755", "Maktfordeling som balanse: makt skal begrense makt."],
    ["Jean-Jacques Rousseau", "1712–1778", "Folkesuverenitet: all legitim makt utgår fra folket. Asymmetrisk maktfordeling der den utøvende makten er underordnet lovgiveren."],
    ["Immanuel Kant", "1724–1804", "Som Rousseau: folkesuverenitet og asymmetrisk maktfordeling. Kalte idealet «republikk»."],
    ["Jürgen Habermas", "f. 1929", "Deliberativt demokrati: beslutninger er bare legitime hvis alle berørte fritt og likt har kunnet delta i meningsbrytningen. «Kraften i de bedre argumenter»."],
    ["Alvin Goldman", "", "En ekspert har avansert og holdbar kunnskap på ett område og kan bruke den på nye problemer. Ekspert på noe, ikke på alt."],
    ["Marquis de Condorcet", "1743–1794", "Juryteoremet: hvis hver har over 50 % sjanse for å ha rett, øker sjansen for at flertallet har rett jo flere som deltar."],
    ["Hélène Landemore", "f. 1976", "Epistemisk forsvar for demokrati: juryteoremet, inkluderende deliberasjon slår ekspertdiskusjoner, og empiri (Islands grunnlov, det franske klimakonventet)."],
    ["Jason Brennan", "f. 1979", "Epistokrati: kompetansetest for stemmerett, ekstra vekt til de kunnskapsrike eller et ekspertråd med veto. Juryteoremet slår motsatt vei hvis folk oftere tar feil."],
    ["Nadia Urbinati", "f. 1955", "Mot Landemore: demokratiet må begrunnes i sin egenverdi, retten til selvstyre, ikke i at det gir bedre beslutninger."],
    ["Daniel Kahneman", "1934–2024", "Eksperter gjør også logiske feil."],
    ["Philip Tetlock", "f. 1954", "Eksperter er for skråsikre i spådommene sine."],
    ["Thomas Christiano", "", "Ekspertstyre fremmedgjør borgerne, fordi de ikke lenger ser seg som forfattere av lovene."],
  ],
  ingenioransvar: [
    ["Ibo van de Poel", "", "(Med Lambèr Royakkers.) Skiller passivt og aktivt ansvar, gir fire betingelser for klanderverdighet og drøfter separatisme, teknokrati og varsling som modeller for ingeniørers ansvar."],
    ["Roger Boisjoly", "1938–2012", "Ingeniøren som advarte før Challenger-ulykken (1986). Eksempel i drøftingen av varsling og ingeniørers ansvar."],
  ],
  miljoetikk: [
    ["Mike W. Martin", "", "(Med Roland Schinzinger.) Kontrasterer «tekno-tenkning» med «grønn filosofi», og mener ingeniører kan forene begge."],
    ["Adam Smith", "1723–1790", "Den usynlige hånd: egeninteresse i et fritt marked fører til fellesskapets beste. Tar ikke hensyn til eksternaliteter."],
    ["Garrett Hardin", "1915–2003", "Allmenningens tragedie: en felles ressurs ødelegges når hver bruker følger egennytten. Løsning: regulering."],
    ["Immanuel Kant", "1724–1804", "Antroposentrisk: bare mennesker har egenverdi."],
    ["Peter Singer", "f. 1946", "Delvis unntak fra antroposentrismen: alle følende vesener har moralsk status."],
    ["Albert Schweitzer", "1875–1965", "Biosentrisme: alle levende vesener har egenverdi."],
    ["Paul W. Taylor", "1923–2015", "Biosentrisme: alle levende vesener har egenverdi, men ikke nødvendigvis lik moralsk status."],
    ["Aldo Leopold", "1887–1948", "Økosentrisme: helheten, økosystemet, har verdi, ikke bare individene."],
  ],
  baerekraft: [
    ["Gro Harlem Brundtland", "f. 1939", "Ledet kommisjonen bak Vår felles framtid (1987): bærekraftig utvikling møter dagens behov uten å ødelegge fremtidige generasjoners mulighet til å møte sine."],
    ["John Elkington", "f. 1949", "Den triple bunnlinja: bedrifter skal måles på miljø og sosiale forhold i tillegg til økonomi (people, planet, profit)."],
  ],
  datamaskiner: [
    ["Einar Duenger Bøhn", "", "Datamaskiner kan ikke tenke, fordi tenkning krever bevissthet: subjektiv erfaring som gir en livsverden og deltakelse i en kollektiv livsform. Ikke logisk umulig, men et prinsipielt problem."],
    ["Alan Turing", "1912–1954", "Turingtesten: kan maskinen ikke skilles fra et menneske, er den intelligent. Å nekte den det bare fordi den er en maskin, er diskriminering."],
    ["John Searle", "1932–2025", "Det kinesiske rommet: atferd og symbolbehandling er ikke forståelse. Skiller svak og sterk KI. Bøhn synes argumentet er litt overflatisk."],
    ["Hubert Dreyfus", "1929–2017", "All KI, også maskinlæring, er regelfølging på input. Maskiner mangler en livsverden og takler derfor ikke kontekstskifter."],
    ["Ludwig Wittgenstein", "1889–1951", "Å følge en regel er mer enn å handle i samsvar med den; det er en praksis i et sosialt fellesskap. Privat regelfølging er umulig."],
    ["David Chalmers", "f. 1966", "Det vanskelige bevissthetsproblemet, som Bøhns kritikk bygger på."],
  ],
  fjelland: [
    ["Ragnar Fjelland", "", "Teknologisk fremskritt er ikke alltid sosialt fremskritt. Teknologien stiller krav, men bestemmer ikke samfunnet (mot determinisme). Diskontering i nytte-kostnadsanalyser undervurderer fremtidige skader."],
    ["Hans Jonas", "1903–1993", "Ansvarsetikk: teknologien gir globale og langvarige følger, så vi har ansvar også for dem som ikke er født ennå."],
    ["Karl Marx", "1818–1883", "Teknologi kan frigjøre, men også disiplinere og utnytte."],
    ["Friedrich Engels", "1820–1895", "Industrien krever underordning."],
  ],
};

const etternavn = (navn: string) => navn.split(" ").at(-1)!;
export const anker = (navn: string) => "p-" + navn.toLowerCase().replace(/[^\p{L}\d]+/gu, "-");

// Alle personer fra alle kapitler, sortert på etternavn. Samme person i flere kapitler gir én rad per kapittel.
export const personliste: Begrep[] = kapitler
  .flatMap((k) =>
    (personer[k.slug] ?? []).map(([navn, ar, mener]) => ({
      term: ar ? `${navn} (${ar})` : navn,
      sortering: etternavn(navn),
      anker: anker(navn),
      forklaring: mener,
      slug: k.slug,
      kapittel: k.tittel,
      del: k.del,
    })),
  )
  .sort((a, b) => a.sortering.localeCompare(b.sortering, "nb") || a.term.localeCompare(b.term, "nb"));

// Teorier, lover og begreper som står i ordlisten og har en person bak seg: [begrep (eksakt som i kapitler.ts),
// person (eksakt som i personer), navn i spørsmålet]. Navnet i spørsmålet trengs der begrepet røper personen.
// Ukjente begreper eller personer gir feil ved bygging.
const teorier: [begrep: string, person: string, iSporsmal?: string][] = [
  ["Bullshit (Frankfurt)", "Harry Frankfurt", "begrepet «bullshit»"],
  ["Teoretisk, praktisk og taus kunnskap", "Michael Polanyi", "taus kunnskap"],
  ["Ockhams barberkniv", "Vilhelm av Ockham", "barberkniven: velg den enkleste av ellers like gode hypoteser"],
  ["Falsifikasjonisme", "Karl Popper"],
  ["Induksjonsproblemet (Hume)", "David Hume"],
  ["Quine–Duhem-tesen", "Willard Van Orman Quine", "tesen om at hypoteser aldri testes alene"],
  ["Overraskelsesprinsippet (Sober)", "Elliott Sober"],
  ["KUDOS (Merton, 1942)", "Robert K. Merton"],
  ["Interaktive slag (Hacking)", "Ian Hacking"],
  ["Situert kunnskap (Haraway)", "Donna Haraway"],
  ["Standpunktepistemologi (Harding)", "Sandra Harding"],
  ["Paradigme (faglig matrise)", "Thomas Kuhn", "paradigmebegrepet"],
  ["Enhetsvitenskap", "Rudolf Carnap"],
  ["Teleologi", "Aristoteles", "det teleologiske natursynet"],
  ["Evolusjonsteori", "Charles Darwin"],
  ["Relativitetsteori", "Albert Einstein"],
  ["Substansdualisme", "René Descartes"],
  ["Interaksjonsproblemet", "Elisabeth av Böhmen"],
  ["Multippel realisering", "Hilary Putnam"],
  ["Utvidet sinn", "Andy Clark"],
  ["Kunnskapsargumentet (Jackson)", "Frank Jackson"],
  ["Kyborg (Haraway)", "Donna Haraway"],
  ["Er/bør-problemet (Humes lov)", "David Hume", "er/bør-problemet"],
  ["Lykke (Bentham)", "Jeremy Bentham", "lykke som nytelse og fravær av smerte"],
  ["Mills kvalitative skille", "John Stuart Mill", "skillet mellom høyere og lavere gleder"],
  ["Preferanseutilitarisme", "Richard M. Hare"],
  ["Artssjåvinisme (Singer)", "Peter Singer"],
  ["Moralsk flaks", "Thomas Nagel"],
  ["Kategorisk imperativ", "Immanuel Kant"],
  ["Dydsregler (Hursthouse)", "Rosalind Hursthouse"],
  ["«En tanke for mye» (Williams)", "Bernard Williams"],
  ["Skadeprinsippet", "John Stuart Mill"],
  ["Ikke-dominans", "Mary Wollstonecraft"],
  ["Egalitær liberal feminisme (Okin)", "Susan Moller Okin"],
  ["Holistisk liberalisme", "Charles Taylor"],
  ["Kapabilitet", "Martha Nussbaum", "kapabilitetstilnærmingen"],
  ["Deliberativt demokrati (Habermas)", "Jürgen Habermas"],
  ["Ekspert (Goldman)", "Alvin Goldman", "definisjonen av en ekspert"],
  ["Den usynlige hånd", "Adam Smith"],
  ["Allmenningens tragedie", "Garrett Hardin"],
  ["Bærekraftig utvikling", "Gro Harlem Brundtland"],
  ["Den triple bunnlinja (Elkington)", "John Elkington"],
  ["Turingtesten (imitasjonsspillet)", "Alan Turing", "imitasjonsspillet"],
  ["Det kinesiske rommet (Searle)", "John Searle"],
  ["Livsverden (Dreyfus)", "Hubert Dreyfus", "kritikken av KI for å mangle en livsverden"],
  ["Regelfølging (Wittgenstein)", "Ludwig Wittgenstein", "tanken om at privat regelfølging er umulig"],
  ["Hans Jonas' ansvarsetikk", "Hans Jonas", "ansvarsetikken for fremtidige generasjoner"],
];

const levetid = new Map(Object.values(personer).flat().map(([navn, ar]) => [navn, ar]));

// Ordlisten med lenke fra begrepet til personen bak det.
export const ordlisteMedPersoner: Begrep[] = ordliste.map((b) => {
  const t = teorier.find(([begrep]) => begrep === b.term);
  return t ? { ...b, person: { navn: t[1], anker: anker(t[1]) } } : b;
});
for (const [begrep, navn] of teorier) {
  if (!ordliste.some((b) => b.term === begrep)) throw new Error(`Ukjent begrep i teorier: ${begrep}`);
  if (!levetid.has(navn)) throw new Error(`Ukjent person i teorier: ${navn}`);
}

// Quizspørsmål om personer. Feilsvarene er andre personer, helst fra samme kapittel og ellers samme del, slik at
// de er plausible. Personer som nevnes i teksten («Mot Singer»), eller som har samme syn i pensum (likeSyn),
// brukes ikke som feilsvar. Alle id-er starter med «hvem-», som quizen bruker til typefilteret.
const likeSyn = [
  ["Quine", "Duhem"],
  ["Latour", "Woolgar"],
  ["Hurley", "Noë"],
  ["Ihde", "Verbeek", "Latour", "Barad"],
  ["Cartwright", "Dupré"],
  ["Clark", "Chalmers"],
  ["Sen", "Nussbaum"],
  ["Christensen", "Nussbaum"],
  ["Rousseau", "Kant"],
  ["Husserl", "Merleau-Ponty"],
  ["Galilei", "Descartes", "Newton"],
  ["Schweitzer", "Taylor"],
];
const sammeSyn = (a: string, b: string) =>
  likeSyn.some((g) => g.includes(etternavn(a)) && g.includes(etternavn(b)));

function sporsmal(id: string, slug: string, navn: string, tekst: string, sp: string, i: number): QuizSporsmal[] {
  const nevnt = (n: string) => tekst.toLowerCase().includes(etternavn(n).toLowerCase());
  if (nevnt(navn)) return []; // teksten røper svaret
  const k = finnKapittel(slug)!;
  const navnFra = (ks: typeof kapitler) => ks.flatMap((x) => (personer[x.slug] ?? []).map(([n]) => n));
  const rot = <T,>(xs: T[]) => [...xs.slice(i % (xs.length || 1)), ...xs.slice(0, i % (xs.length || 1))];
  const kandidater = [
    ...rot(navnFra([k])),
    ...rot(navnFra(kapitler.filter((x) => x.del === k.del && x !== k))),
    ...rot(navnFra(kapitler.filter((x) => x.del !== k.del))),
  ];
  const feil = [...new Set(kandidater)].filter((n) => n !== navn && !nevnt(n) && !sammeSyn(n, navn)).slice(0, 3);
  const ar = levetid.get(navn);
  return [
    {
      id,
      kapittel: slug,
      sporsmal: sp,
      alternativer: [navn, ...feil] as QuizSporsmal["alternativer"],
      forklaring: `${navn}${ar ? ` (${ar})` : ""}.`,
    },
  ];
}

// «Hvem mente dette? «…»» fra personlisten, og «Hvem står bak …?» fra teoriene.
export const hvemMente: QuizSporsmal[] = [
  ...kapitler.flatMap((k) =>
    (personer[k.slug] ?? []).flatMap(([navn, , mener], i) =>
      sporsmal(`hvem-${k.slug}-${navn}`, k.slug, navn, mener, `Hvem mente dette? «${mener}»`, i),
    ),
  ),
  ...teorier.flatMap(([begrep, navn, iSporsmal], i) => {
    const b = ordliste.find((x) => x.term === begrep)!;
    const tittel = iSporsmal ?? begrep.replace(/ \([^)]*\)$/, "").replace(/^(\P{L}*)(\p{Lu})(?=\p{Ll})/u, (_, a, b) => a + b.toLowerCase());
    return sporsmal(`hvem-bak-${begrep}`, b.slug, navn, tittel, `Hvem står bak ${tittel}?`, i);
  }),
];
