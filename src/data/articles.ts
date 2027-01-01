// Blogartikelen. body is HTML; houd feiten controleerbaar en link naar relevante pagina's.
//
// BLOGFOTO AANPASSEN (zie ook docs/blogfoto-aanpassen.md):
//  - img:    pad naar de foto. Zet nieuwe foto's in public/images/blog/ en noem ze naar de slug.
//            Beste formaat: liggend 16:10, bijvoorbeeld 1600 x 1000 pixels.
//  - imgPos: (optioneel) welk deel van de foto zichtbaar blijft als er toch iets afvalt,
//            bijv. 'center', 'top', 'bottom', 'left', 'right' of '50% 30%'. Standaard 'center'.
//  - imgAlt: korte omschrijving van de foto (voor Google en blinde bezoekers).
export interface Article { slug: string; title: string; desc: string; date: string; updated?: string; img: string; imgPos?: string; imgAlt: string; intro: string; body: string }

export const articles: Article[] = [
  {
    slug: 'nieuwjaarsborrel-amstelveen',
    title: 'Gelukkig 2027! Nieuwjaarsborrel in Amstelveen',
    desc: 'Telepizza wenst heel Amstelveen een gelukkig 2027! Plan je nieuwjaarsborrel in ons restaurant of op kantoor, met pizza, hapjes en drankjes. Vraag het aan.',
    date: '2027-01-01', img: '/images/blog/nieuwjaarsborrel-amstelveen.webp', imgAlt: 'Gevel van Telepizza aan de Amsterdamseweg in Amstelveen met vuurwerk en 2027 in de lucht, bewerkte foto',
    intro: 'Namens het hele team van Telepizza: gelukkig nieuwjaar, Amstelveen! We wensen jou en iedereen om je heen een gezond, gezellig en smakelijk 2027. En omdat proosten samen leuker is, lees je hier hoe je een nieuwjaarsborrel regelt zonder zelf uren in de keuken te staan.',
    body: `
<h2>Bedankt voor het afgelopen jaar</h2>
<p>Of je nu aan tafel zat, je pizza kwam afhalen of ons liet bezorgen: dankjewel. In december gingen we naar <a href="/blog/4-8-sterren-google-reviews/">4,8 sterren op Google</a>, en dat is helemaal aan jullie te danken. Als familiebedrijf zitten we al sinds 1984 aan de Amsterdamseweg, en ook in 2027 staat de oven weer voor je aan.</p>
<h2>Een nieuwjaarsborrel in Amstelveen: bij ons of op locatie</h2>
<p>Januari is de maand om het jaar samen te beginnen: met collega’s, de sportclub, de buren of de familie. Je kunt dat op twee manieren doen.</p>
<ul>
<li><strong>In ons restaurant:</strong> schuif aan onder de neon en de plantenwand, met pizza om te delen en een drankje erbij. Wij doen de afwas. <a href="/restaurant-amstelveen/">Reserveer een tafel</a> of bel ons als je met een grotere groep komt.</li>
<li><strong>Op kantoor, in de kantine of thuis:</strong> wij verzorgen het eten op locatie in Amstelveen, Buitenveldert en op de Zuidas. Bekijk de mogelijkheden voor <a href="/catering-italiaans-restaurant-amstelveen/">catering in Amstelveen</a>.</li>
</ul>
<h2>Wat zet je op tafel?</h2>
<p>Op een borrel wil je eten dat makkelijk te delen is. Deze combinatie werkt goed:</p>
<ul>
<li><strong>Om mee te beginnen:</strong> bruschetta, focaccia, stokbrood met kruidenboter en bitterballen.</li>
<li><strong>Als hoofdrol:</strong> verschillende <a href="/pizza-amstelveen/">pizza’s</a> in punten gesneden. Neem een paar klassiekers zoals margherita en salami, en een paar specials zoals de Telepizza of de Popeye Speciale.</li>
<li><strong>Voor de grote trek:</strong> een schaal lasagna of <a href="/pasta-amstelveen/">pasta</a> uit de oven.</li>
<li><strong>Iets fris ernaast:</strong> caprese met tomaat en mozzarella, of een groene salade.</li>
<li><strong>Zoet afsluiten:</strong> tiramisu.</li>
</ul>
<p>Alle gerechten en prijzen staan op onze <a href="/menu-italiaans-restaurant-amstelveen/">menukaart</a>.</p>
<h2>Iedereen kan mee-eten</h2>
<p>In een grote groep zijn er altijd verschillende wensen. We werken met halal vlees, en de paar gerechten met varkensvlees staan duidelijk op de kaart. Meer weten? Kijk op onze <a href="/halal-restaurant-amstelveen/">halal-pagina</a>. Ook voor vegetariërs is er genoeg te kiezen, zie onze tips voor <a href="/blog/vegetarisch-eten-amstelveen/">vegetarisch eten</a>. Geef allergieën altijd vooraf aan ons door.</p>
<h2>Proosten met een eigen bar</h2>
<p>Wil je er echt een feest van maken? Met onze mobiele barservice brengen we cocktails, mocktails, speciaalbier en frisdrank naar jouw locatie, met ervaren personeel erbij. Met mocktails proost ook iedereen mee die in januari geen alcohol drinkt.</p>
<h2>Zo regel je het in drie stappen</h2>
<ol>
<li><strong>Kies een datum en tel je gasten.</strong> Een schatting is genoeg om te beginnen. Houd er rekening mee dat ons restaurant op maandag gesloten is.</li>
<li><strong>Neem contact op.</strong> Bel <a href="tel:+31206435287">020-6435287</a> of vraag via onze <a href="/catering-italiaans-restaurant-amstelveen/">cateringpagina</a> een vrijblijvende offerte aan.</li>
<li><strong>Stem het menu af.</strong> We denken mee over de hoeveelheden, de dieetwensen en de drankjes.</li>
</ol>
<p>Wacht niet te lang: hoe eerder je belt, hoe meer er mogelijk is, zeker op vrijdag en in het weekend.</p>
<h2>Op een mooi 2027</h2>
<p>Borrel of geen borrel, je bent het hele jaar welkom aan de Amsterdamseweg 452. Heb je vandaag geen zin om te koken? <a href="/bezorgen-amstelveen/">Laat je eten bezorgen of haal het af</a>. Buon anno, Amstelveen, en tot snel!</p>
`,
  },
  {
    slug: '4-8-sterren-google-reviews',
    title: 'Dankjewel Amstelveen: Telepizza nu 4,8 sterren op Google',
    desc: 'Telepizza Amstelveen staat nu op 4,8 sterren op Google, met bijna 1.500 reviews. Lees wat gasten waarderen en hoe jij je ervaring deelt.',
    date: '2026-12-12', img: '/images/blog/4-8-sterren-google-reviews.webp', imgAlt: 'Telepizza Amstelveen scoort 4,8 sterren op Google met bijna 1.500 reviews',
    intro: 'Onze score op Google is gestegen van 4,7 naar 4,8 sterren, en we tellen inmiddels bijna 1.500 reviews. Voor een lokaal restaurant in Amstelveen is dat iets waar we als team ontzettend trots op zijn, en vooral dankbaar voor.',
    body: `
<h2>Van 4,7 naar 4,8: waarom dat zoveel betekent</h2>
<p>Bij bijna 1.500 beoordelingen beweegt een gemiddelde niet zomaar. Om van 4,7 naar 4,8 te gaan, moeten heel veel gasten achter elkaar een topervaring hebben gehad. Het gaat dus niet om één goede avond, maar om elke dag opnieuw: verse pizza, vriendelijke service en bezorging die warm aankomt.</p>
<h2>Wat onze gasten waarderen</h2>
<ul>
<li><strong>Vers en vol van smaak:</strong> handgerekt deeg, huisgemaakte tomatensaus en pasta die met zorg wordt bereid. Lees meer over onze <a href="/pizza-amstelveen/">pizza</a> en <a href="/pasta-amstelveen/">pasta</a>.</li>
<li><strong>Halal vlees:</strong> iedereen kan zorgeloos mee-eten. Meer daarover op onze <a href="/halal-restaurant-amstelveen/">halal-pagina</a>.</li>
<li><strong>Gastvrijheid:</strong> een familiebedrijf waar je je welkom voelt, of je nu aan tafel zit of afhaalt.</li>
<li><strong>Eerlijke prijzen:</strong> goed eten hoeft geen fortuin te kosten.</li>
</ul>
<h2>Achter elke ster zit een team</h2>
<p>Die 4,8 sterren zijn niet van ons alleen. Ze zijn van de koks die elk deeg met aandacht bereiden, van de bezorgers die door weer en wind rijden en van de bediening die jou als gast welkom laat voelen. Dankjewel aan iedereen die hier elke dag aan bijdraagt.</p>
<h2>Wij lezen elke review</h2>
<p>Iedere beoordeling wordt gelezen, de lovende én de kritische. Complimenten geven ons energie, tips helpen ons beter te worden. Juist die feedback heeft ons stap voor stap laten groeien naar waar we nu staan.</p>
<h2>Help ons naar 1.500 (en verder!)</h2>
<p>We zitten zo dichtbij de 1.500 reviews. Heb je onlangs bij ons gegeten of besteld? Deel je ervaring dan op Google: het kost een minuutje en helpt andere Amstelveners om ons te vinden. Zoek op <strong>Restaurant Telepizza Amstelveen</strong> en klik op <em>Review schrijven</em>, of lees eerst wat anderen zeggen op onze <a href="/reviews/">reviewpagina</a>.</p>
<h2>Nog nooit bij ons geweest?</h2>
<p>Ontdek dan zelf waar al die sterren vandaan komen. <a href="/restaurant-amstelveen/">Reserveer een tafel</a> aan de Amsterdamseweg 452, haal af of <a href="/bezorgen-amstelveen/">laat bezorgen</a>. Grazie mille, Amstelveen, op naar de volgende ster!</p>
`,
  },
  {
    slug: 'kerst-vieren-amstelveen',
    title: 'Kerst vieren in Amstelveen: gezellig tafelen bij Telepizza',
    desc: 'Op zoek naar een gezellig kerstdiner in Amstelveen? Geniet bij Telepizza van Italiaanse klassiekers, halal vlees en ons driegangenmenu voor € 25,95.',
    date: '2026-12-06', img: '/images/blog/kerst-vieren-amstelveen.webp', imgAlt: 'Pizza’s met kerstlampjes en sneeuw: Buon Natale bij Telepizza Amstelveen',
    intro: 'December is de maand van samenkomen: lange avonden, lichtjes op straat en een tafel vol mensen die je dierbaar zijn. Tussen boodschappen, cadeaus en drukke agenda’s blijft er weinig tijd over om uren in de keuken te staan. Daarom nodigen we je uit om deze feestdagen bij Telepizza in Amstelveen aan tafel te schuiven, of de Italiaanse keuken gewoon thuis te laten bezorgen.',
    body: `
<h2>Een Italiaans kerstdiner zonder gedoe</h2>
<p>In Italië draait Kerst om eten, familie en tijd voor elkaar. Die sfeer brengen we graag naar Amstelveen. Begin met een fris voorgerecht, ga door met een vers gebakken pizza of een rijk pastagerecht en sluit af met iets zoets. Geen afwas, geen stress, alleen genieten.</p>
<p><strong>Tip:</strong> ons driegangenmenu voor € 25,95 is ideaal voor een ontspannen kerstavond. Kies een voorgerecht en een hoofdgerecht en sluit af met onze tiramisu.</p>
<h2>Iedereen aan tafel: halal vlees</h2>
<p>Bij een feestmaal wil je dat iedereen zorgeloos mee kan eten. Daarom werken we met halal vlees: onze ham is kalkoen, salami en pepperoni zijn van rund, de spareribs zijn halal kalfsvlees en onze shoarma is lamsvlees. De paar gerechten met varkensvlees, zoals Parmaham en bacon, staan duidelijk op de kaart. Lees meer op onze <a href="/halal-restaurant-amstelveen/">halal-pagina</a>.</p>
<h2>Kerstideeën voor elk gezelschap</h2>
<ul>
<li><strong>Met de familie:</strong> bestel een paar grote pizza’s om te delen en zet er een salade naast, zoals de Carpaccio Salade. Iedereen pakt wat hij lekker vindt.</li>
<li><strong>Met collega’s of vrienden:</strong> een kerstborrel of eindejaarsdiner? Reserveer op tijd, want de decemberavonden lopen snel vol. Voor grotere groepen is er ook <a href="/catering-italiaans-restaurant-amstelveen/">catering</a>.</li>
<li><strong>Thuis op de bank:</strong> bestel online en we <a href="/bezorgen-amstelveen/">bezorgen</a> je Italiaanse kerstmaaltijd warm aan huis in Amstelveen.</li>
</ul>
<h2>Tijdens de feestdagen: plan vooruit</h2>
<p>Rond Kerst en Oud &amp; Nieuw is het extra druk. Wil je zeker zijn van een plek, <a href="/restaurant-amstelveen/">reserveer dan vooraf</a> of bestel je bezorging op tijd. De actuele openingstijden tijdens de feestdagen vind je altijd op ons Google-bedrijfsprofiel.</p>
<h2>Tot snel bij Telepizza!</h2>
<p>Met het hele gezin, met z’n tweeën of gewoon thuis: wij zorgen voor het eten, jij voor de gezelligheid. Namens het hele team: fijne feestdagen en buon Natale!</p>
`,
  },
  {
    slug: 'beste-pizza-amstelveen',
    title: 'Waar herken je een goede pizza aan? Tips uit onze keuken',
    desc: 'Waaraan herken je een goede pizza? Over deeg, rijstijd, saus, kaas, toppings en de oven, met tips uit de keuken van Telepizza, pizza bakken sinds 1984.',
    date: '2026-10-30', updated: '2026-11-09', img: '/images/pizza-groente.webp', imgAlt: 'Pizza met verse groenten en geitenkaas van Telepizza Amstelveen',
    intro: 'Iedereen heeft een mening over pizza, maar over een paar dingen zijn pizzabakkers het eens. Na ruim veertig jaar pizza bakken aan de Amsterdamseweg zetten we op een rij waaraan je een goede pizza herkent, of je hem nu bij ons eet of ergens anders.',
    body: `
<h2>Het deeg: de basis van alles</h2>
<p>Een pizza is zo goed als zijn deeg. Bloem, water, gist, zout en een beetje olijfolie: meer is er niet nodig, maar de verhouding en de tijd maken het verschil. Goed deeg krijgt de tijd om te rijzen. Tijdens het rijzen ontwikkelt het smaak en wordt het soepel, waardoor het later licht verteerbaar is. Deeg dat te snel gemaakt wordt, smaakt vlak en wordt taai.</p>
<p>Je ziet het verschil al aan de rand. Een goede pizza heeft een rand met luchtbellen, die van buiten knapperig is en van binnen zacht. Dat krijg je alleen als het deeg met de hand wordt uitgerekt. Een deegroller drukt de lucht eruit; met je handen duw je de lucht juist naar de rand. Daarom rekken wij elke bodem met de hand uit, al sinds de eerste pizza die we in 1984 bakten.</p>

<h2>Hoe dik moet een pizza zijn?</h2>
<p>Dat is een kwestie van smaak. Een Napolitaanse pizza heeft een dunne bodem en een dikke, luchtige rand. Een Romeinse pizza is juist dun en krokant tot aan de rand. Een goede pizza is in elk geval niet zo dun dat hij scheurt onder het beleg, en niet zo dik dat je vooral brood eet. Pak een punt op: zakt de punt helemaal door, dan is de bodem te nat of te dun. Blijft hij stijf als een cracker, dan is hij te lang gebakken.</p>

<h2>De tomatensaus</h2>
<p>De saus hoort de pizza te dragen, niet te overheersen. Een goede tomatensaus is eenvoudig: tomaat, een beetje knoflook, olijfolie en kruiden zoals oregano of basilicum. Hij is niet zoet en niet waterig. Te veel saus maakt de bodem slap, te weinig maakt de pizza droog. Wij maken onze tomatensaus zelf, zodat we de smaak en de dikte precies goed kunnen houden.</p>

<h2>Kaas en toppings in balans</h2>
<p>Meer is niet altijd beter. Een pizza met een berg beleg wordt zwaar, en het vocht uit groenten en vlees maakt de bodem slap. Kijk liever naar de kwaliteit en de combinatie. Een paar goede ingrediënten die bij elkaar passen, zeggen meer dan tien halve. Denk aan Parmaham met rucola en Parmezaanse kaas, of geitenkaas met spinazie en een beetje honing, zoals op onze Popeye Speciale.</p>
<p>Let ook op wanneer toppings op de pizza gaan. Rucola, Parmaham en verse basilicum horen er pas na het bakken op; in de oven verliezen ze hun frisheid. Kaas moet net gesmolten zijn en licht bruin op de plekken waar hij bubbelt, niet olieachtig of verbrand.</p>

<h2>De oven: kort en heet</h2>
<p>Een pizza hoort kort en heet gebakken te worden. Bij een hoge temperatuur bakt de bodem knapperig af terwijl de kaas net smelt en de rand mooi kleurt. Bak je te lang op een lage temperatuur, dan droogt de pizza uit voordat hij goed gebakken is. Een paar donkere plekjes op de rand zijn geen fout maar een teken van een hete oven.</p>

<h2>Wat ervaring je leert</h2>
<p>Pizza bakken lijkt eenvoudig, maar het verschil zit in de details. Hoe het deeg voelt op een warme zomerdag of een vochtige herfstavond. Hoeveel saus een bodem kan hebben. Wanneer een pizza uit de oven moet. Dat leer je niet uit een recept, maar door het elke dag te doen. Sinds 1984 bakken we pizza’s voor gasten in Amstelveen, Buitenveldert en verder, en nog steeds proeven we elke dag of het goed is.</p>

<h2>Eet hem vers</h2>
<p>Pizza is op zijn best in de eerste minuten na de oven. Daarom proef je het verschil het meest als je aan tafel eet. Laat je hem bezorgen, eet hem dan meteen, en warm een koude punt op in de oven in plaats van in de magnetron. Zo blijft de bodem knapperig.</p>

<h2>Proef het zelf</h2>
<p>Ben je voor het eerst bij ons? Begin met een klassieker zoals de margherita of de pepperoni, zodat je het deeg en de saus goed proeft. Durf je meer, kies dan de Telepizza, onze huisspecialiteit, of de Specialiteit van de Chef met Parmaham en rucola. Alles over onze pizza’s, prijzen en bezorging lees je op de pagina <a href="/pizza-amstelveen/">pizza Amstelveen</a>. Liever aan tafel? <a href="/restaurant-amstelveen/">Reserveer in ons restaurant</a> aan de Amsterdamseweg.</p>
`,
  },
  {
    slug: 'halal-uit-eten-amstelveen',
    title: 'Halal uit eten in Amstelveen: Italiaans, grill en meer',
    desc: 'Halal uit eten in Amstelveen? Bij Telepizza is het vlees halal, van lamsshoarma tot kalfsribs. Gerechten met varkensvlees staan duidelijk gemarkeerd.',
    date: '2026-10-28', img: '/images/eigen/steak-grill.webp', imgAlt: 'Steak van de grill bij Telepizza Amstelveen',
    intro: 'Een restaurant vinden waar je zonder twijfel vlees kunt bestellen is niet altijd makkelijk. Bij Telepizza Amstelveen is het vlees halal. Zo kan iedereen aan tafel kiezen wat hij of zij wil.',
    body: `
<h2>Halal vlees, duidelijk gemarkeerd</h2>
<p>Bij Telepizza hoef je niet te vragen welke gerechten halal zijn: al het vlees dat we gebruiken is halal. Dat geldt voor de rundersalami en runderpepperoni op de pizza, de kalkoenham, de kipfilet in de pasta, de shoarma van de spies en de steaks van de grill.</p>
<h2>Italiaanse gerechten met halal vlees</h2>
<p>Juist bij Italiaans eten is halal vlees niet vanzelfsprekend. Denk aan pizza salami, pizza pepperoni, pasta bolognese met rundergehakt of lasagne. Bij ons kun je die klassiekers gewoon bestellen. Kijk voor alle opties op onze pagina over <a href="/halal-restaurant-amstelveen/">halal eten in Amstelveen</a>.</p>
<h2>Van de grill</h2>
<p>Liever een stuk vlees? Kies een biefstuk met champignon- of peperroomsaus, een ribeye, entrecote of de ossenhaas dello chef. Ook de spare ribs, sweet of hot, zijn populair. Alles komt met gemengde salade en frites of aardappelschijfjes. Meer op de pagina <a href="/steak-grill-amstelveen/">steaks en grill</a>.</p>
<h2>Shoarma</h2>
<p>Naast Italiaanse gerechten serveren we <a href="/shoarma-amstelveen/">shoarma</a>: als schotel, op een pizza of in een calzone. Ook hier is het vlees halal (de shoarma is lamsvlees), met huisgemaakte knoflooksaus en sambal.</p>
<h2>Voor gezinnen en groepen</h2>
<p>Telepizza is een familierestaurant. Grote tafels zijn geen probleem; bel ons vooraf, dan zetten we alles klaar. Ook voor <a href="/catering-italiaans-restaurant-amstelveen/">catering</a> bij feesten en bijeenkomsten kun je bij ons terecht.</p>
<h2>Openingstijden</h2>
<p>We zijn open van dinsdag tot en met zondag vanaf 14:45: tot 02:00, op vrijdag en zaterdag tot 03:20 en op zondag tot 02:15. <a href="/contact-route/">Plan je route</a> of reserveer direct een tafel.</p>`,
  },
  {
    slug: 'verjaardag-vieren-restaurant-amstelveen',
    title: 'Je verjaardag vieren in een restaurant in Amstelveen',
    desc: 'Op zoek naar een restaurant in Amstelveen om je verjaardag te vieren? Tips voor een etentje met familie of vrienden, met pizza, pasta en desserts.',
    date: '2026-10-24', img: '/images/ph/gasten.webp', imgAlt: 'Neon in de zaal van Telepizza Amstelveen',
    intro: 'Een verjaardag vier je het liefst samen, aan een lange tafel met goed eten. Italiaans eten is daarvoor ideaal: er is voor iedereen iets, van kinderen tot opa en oma. Zo organiseer je het.',
    body: `
<h2>Waarom Italiaans werkt voor een feestje</h2>
<p>Pizza en pasta vallen bij bijna iedereen in de smaak. Je kunt delen, iedereen kiest zijn eigen favoriet en er zijn vegetarische opties en gerechten met vis of vlees. Bij Telepizza is bovendien het vlees halal.</p>
<h2>Tip 1: reserveer op tijd</h2>
<p>Vooral op vrijdag- en zaterdagavond is het druk. Reserveer daarom een paar dagen van tevoren via TheFork of bel ons op 020-6435287. Geef het aantal personen door en of er kinderen bij zijn, dan zetten we de tafels klaar.</p>
<h2>Tip 2: begin met iets om te delen</h2>
<p>Bestel een paar voorgerechten voor op tafel: stokbrood met kruidenboter, focaccia, bruschetta of carpaccio. Zo kan iedereen meteen aanschuiven terwijl de hoofdgerechten worden bereid.</p>
<h2>Tip 3: mix pizza, pasta en grill</h2>
<p>Laat iedereen kiezen uit pizza, <a href="/pasta-amstelveen/">pasta</a> of iets van de <a href="/steak-grill-amstelveen/">grill</a>. Pizza’s zijn ook leuk om in het midden te zetten en te delen.</p>
<h2>Tip 4: sluit af met een dessert</h2>
<p>Een verjaardag zonder toetje bestaat niet. Kies huisgemaakte tiramisu, een dame blanche of een coupe met advocaat. Laat het ons weten als er iemand jarig is.</p>
<h2>Thuis of op kantoor vieren?</h2>
<p>Liever thuis of op het werk? Dan verzorgen we <a href="/catering-italiaans-restaurant-amstelveen/">catering</a>, met desgewenst een mobiele bar met cocktails en mocktails.</p>
<h2>Waar zitten we?</h2>
<p>Telepizza ligt aan de Amsterdamseweg 452 in Amstelveen, met gratis parkeren in de buurt. Bekijk ons <a href="/restaurant-amstelveen/">restaurant</a> of ga direct naar het <a href="/menu-italiaans-restaurant-amstelveen/">menu</a>.</p>`,
  },
  {
    slug: 'pasta-carbonara-romeins-of-romig',
    title: 'Pasta carbonara: Romeins of romig?',
    desc: 'Hoort er room in carbonara? De Romeinse klassieker met ei, pecorino en guanciale, en waarom wij kiezen voor een romige versie met spek.',
    date: '2026-10-20', img: '/images/ph/pasta-penne.webp', imgAlt: 'Pasta uit de keuken van Telepizza Amstelveen',
    intro: 'Weinig gerechten zorgen voor zoveel discussie als carbonara. Puristen zeggen: nooit room. Toch is de romige variant in Nederland enorm populair. Wat is het verschil, en hoe maken wij hem?',
    body: `
<h2>De Romeinse carbonara</h2>
<p>De klassieke carbonara komt uit Rome. Het recept is kort: pasta, eidooier, geraspte pecorino romano, gebakken guanciale (gezouten varkenswang) en veel zwarte peper. De saus ontstaat doordat het ei en de kaas binden met een beetje kookwater van de pasta. Room hoort er in die versie niet in.</p>
<h2>De romige variant</h2>
<p>Buiten Italië wordt carbonara vaak met room gemaakt. Dat geeft een zachtere, vollere saus die minder snel schift. Veel van onze gasten kennen en waarderen juist die smaak.</p>
<h2>Zo maken wij hem bij Telepizza</h2>
<p>Onze pasta carbonara maken we met spek (varkensvlees), ei, roomsaus en Parmezaanse kaas. Daarom staat hij op de kaart met het label ‘Niet halal’. Je kiest zelf of je hem met spaghetti of penne wilt. Het resultaat is romig, hartig en vullend: niet de Romeinse versie, maar wel een gerecht waar gasten voor terugkomen.</p>
<h2>Andere pasta’s om te proberen</h2>
<p>Hou je van romig? Probeer dan ook de Pasta Tartufo Zucchine met truffel, champignons en courgette, of de Pasta Salmone met zalm en mosterd-roomsaus. Liever iets met tomaat? Kies arrabbiata, puttanesca of onze huisgemaakte bolognese. Alle opties staan op de pagina <a href="/pasta-amstelveen/">pasta in Amstelveen</a>.</p>
<h2>Proef het zelf</h2>
<p>Carbonara is het lekkerst direct uit de pan. <a href="/restaurant-amstelveen/">Kom bij ons eten</a> aan de Amsterdamseweg en bestel er een frisse salade of een stokbroodje met kruidenboter bij.</p>`,
  },
];

import { moreArticles } from './articles-more';
articles.push(...moreArticles);
articles.sort((a, b) => b.date.localeCompare(a.date));
