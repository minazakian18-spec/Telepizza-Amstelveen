// Venster rechtsonder: tafel reserveren (het scherm van TheFork) en vragen stellen.
// Wordt pas geladen als iemand het opent. Antwoorden komen alleen uit assist-data.json (site.ts en menu.ts):
// er wordt niets verzonnen en vragen worden nergens naartoe gestuurd of bewaard.
import css from './assist.css?inline';

type Item = { n: string; p: string; d: string; h: number };
type Data = {
  phone: string; phoneText: string; email: string; order: string; maps: string; address: string; since: number; parking: string;
  hours: { day: string; schema: string; open: string; close: string }[];
  special: { date: string; label: string; open?: string; close?: string; closed?: boolean }[];
  zones: string[][]; deliveryHours: string; payment: string; menu: { s: string; i: Item[] }[];
};
type Act = { t: string; href?: string; ask?: string; reserve?: boolean };
type Reply = { t: string; list?: string[]; acts?: Act[] };

const T = {
  nl: { title: 'Telepizza Amstelveen', title2: 'Reserveer een tafel', res: 'Reserveren', ask: 'Stel een vraag', close: 'Sluiten', peekT: 'Kies je dag en tijd. Je reserveert direct via TheFork.', peekB: 'Bekijk vrije tijden', alt: 'Zie je niets? Open TheFork', by: 'Mede mogelijk gemaakt door' },
  en: { title: 'Telepizza Amstelveen', title2: 'Book a table', res: 'Book a table', ask: 'Ask a question', close: 'Close', peekT: 'Pick your day and time. You book directly through TheFork.', peekB: 'See available times', alt: 'Nothing showing? Open TheFork', by: 'Made possible by' },
  de: { title: 'Telepizza Amstelveen', title2: 'Tisch reservieren', res: 'Tisch reservieren', ask: '', close: 'Schließen', peekT: 'Wählen Sie Tag und Uhrzeit. Sie reservieren direkt über TheFork.', peekB: 'Freie Zeiten ansehen', alt: 'Nichts zu sehen? TheFork öffnen', by: 'Mit Unterstützung von' },
  fr: { title: 'Telepizza Amstelveen', title2: 'Réserver une table', res: 'Réserver une table', ask: '', close: 'Fermer', peekT: 'Choisissez le jour et l’heure. Vous réservez directement via TheFork.', peekB: 'Voir les horaires libres', alt: 'Rien ne s’affiche ? Ouvrir TheFork', by: 'Rendu possible par' },
  it: { title: 'Telepizza Amstelveen', title2: 'Prenota un tavolo', res: 'Prenota un tavolo', ask: '', close: 'Chiudi', peekT: 'Scegli giorno e orario. Prenoti direttamente tramite TheFork.', peekB: 'Vedi gli orari liberi', alt: 'Non vedi nulla? Apri TheFork', by: 'Reso possibile da' },
  es: { title: 'Telepizza Amstelveen', title2: 'Reservar mesa', res: 'Reservar mesa', ask: '', close: 'Cerrar', peekT: 'Elige día y hora. Reservas directamente con TheFork.', peekB: 'Ver horas libres', alt: '¿No ves nada? Abrir TheFork', by: 'Hecho posible por' },
};
type Lang = keyof typeof T;

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, unknown> = {}, ...kids: (Node | string | null)[]) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === false || v === null) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v as EventListener);
    else if (k === 'class') e.className = String(v);
    else e.setAttribute(k, v === true ? '' : String(v));
  }
  e.append(...kids.filter((x): x is Node | string => x !== null));
  return e;
};

// Tijd in Amsterdam, ongeacht waar de bezoeker is.
const ams = (d = new Date()) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Amsterdam', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d).map(x => [x.type, x.value]));
  return { iso: `${p.year}-${p.month}-${p.day}`, hm: `${p.hour}:${p.minute}` };
};
const noon = (iso: string) => new Date(iso + 'T12:00:00Z');
const addDays = (iso: string, n: number) => { const d = noon(iso); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const weekday = (iso: string) => noon(iso).toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });
const dayHours = (D: Data, iso: string): { open: string; close: string } | null => {
  const s = D.special.find(x => x.date === iso);
  if (s) return s.closed ? null : { open: s.open!, close: s.close! };
  return D.hours.find(h => h.schema === weekday(iso)) ?? null;
};
let D: Data, lang: Lang, t: (typeof T)[Lang], box: HTMLElement, last: HTMLElement | null = null;

/* ---------- Reserveren: het scherm van TheFork, pas geladen als iemand het opent ---------- */
const fork = () => (window as unknown as { __tpRes: string }).__tpRes;
function loadFork(pane: HTMLElement) {
  if (pane.childElementCount) return;
  pane.append(el('iframe', { src: fork(), title: t.title2 + ' (TheFork)', allow: 'payment *' }), el('a', { class: 'as-alt', href: fork(), target: '_blank', rel: 'noopener' }, t.alt));
}

/* ---------- Vragen ---------- */
const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’'`]/g, '').replace(/[^a-z0-9€ ]+/g, ' ').replace(/\s+/g, ' ').trim();
const P = (nl: string, en: string) => (lang === 'nl' ? nl : en);
const dayName = (h: { day: string; schema: string }) => P(h.day, h.schema);
const enHours = (s: string) => Object.entries({ 'Dinsdag t/m donderdag': 'Tuesday to Thursday', 'vrijdag en zaterdag': 'Friday and Saturday', zondag: 'Sunday', 'maandag gesloten': 'closed on Monday' }).reduce((a, [x, y]) => a.replace(x, y), s);
const LINK = { menu: P2('/menu-italiaans-restaurant-amstelveen/', '/en/menu/'), cat: P2('/catering-italiaans-restaurant-amstelveen/', '/en/catering/'), contact: P2('/contact-route/', '/en/contact/'), halal: P2('/halal-restaurant-amstelveen/', '/en/menu/'), del: P2('/bezorgen-amstelveen/', '/en/pizza-delivery-amstelveen/') };
function P2(nl: string, en: string) { return () => P(nl, en); }
const aMenu = (): Act => ({ t: P('Bekijk het menu', 'View the menu'), href: LINK.menu() });
const aCall = (): Act => ({ t: P('Bel ', 'Call ') + D.phoneText, href: 'tel:' + D.phone });
const aOrder = (): Act => ({ t: P('Online bestellen', 'Order online'), href: D.order });
const aRes = (): Act => ({ t: P('Tafel reserveren', 'Book a table'), reserve: true });
const line = (i: Item) => `${i.n}${i.p ? ': ' + i.p : ''}${i.h ? P(' (niet halal)', ' (not halal)') : ''}`;

function openNow(): string {
  const n = ams(), y = addDays(n.iso, -1), hy = dayHours(D, y), h = dayHours(D, n.iso);
  if (hy && hy.close < '12:00' && n.hm < hy.close) return P(`We zijn nu open, tot ${hy.close}.`, `We are open now, until ${hy.close}.`);
  if (!h) return P('Vandaag zijn we gesloten.', 'We are closed today.');
  return n.hm < h.open ? P(`Vandaag gaan we open om ${h.open}.`, `We open at ${h.open} today.`) : P(`We zijn nu open, tot ${h.close}.`, `We are open now, until ${h.close}.`);
}
const stop = new Set('de het een en of is zijn er wat kost kosten hoeveel hebben heb jullie u je ik wil graag met van voor op in aan bij ook prijs prijzen gerecht gerechten eten kan kunnen mag the a an and or is are do you have how much does cost price of with for i want can what which welke toe to me my mijn'.split(' '));
function findDishes(q: string): Item[] {
  const words = q.split(' ').filter(w => w.length > 2 && !stop.has(w)); if (!words.length) return [];
  const all = D.menu.flatMap(s => s.i.map(i => ({ i, name: plain(i.n), text: plain(i.n + ' ' + i.d) })));
  const stem = (w: string) => w.replace(/(s|en|es)$/, '');
  const score = all.map(x => ({ ...x, s: words.reduce((a, w) => { const k = stem(w).length > 3 ? stem(w) : w; return a + (new RegExp(`\\b${k}`).test(x.name) || (k.length > 6 && x.name.replace(/ /g, '').includes(k)) ? 3 : new RegExp(`\\b${k}`).test(x.text) ? 1 : 0); }, 0) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
  const top = score[0]?.s ?? 0;
  return score.filter(x => x.s === top).map(x => x.i);
}
const CATS: [RegExp, RegExp][] = [[/voorgerecht|starter/, /^Voorgerechten/], [/\bsoep|soup/, /^Soepen/], [/salade|salad/, /^Salades/], [/calzone/, /^Calzone/], [/burger/, /^Burgers/], [/schotel|platter/, /^Schotels/], [/\bvisgerecht|\bvis\b|\bfish/, /^(Visgerechten|Pizza’s met vis)/], [/steak|biefstuk|vleesgerecht|\bgrill/, /^Vleesgerechten/], [/dessert|toetje|nagerecht|\bijs|ice cream/, /^IJs/], [/snack/, /^Snacks/], [/\bsaus|sauce/, /^Sauzen/], [/bijgerecht|side/, /^Bijgerechten/], [/topping/, /^Extra toppings/], [/pasta/, /^Pasta/]];

function answer(raw: string): Reply {
  const q = plain(raw), has = (r: RegExp) => r.test(q);
  const pc = q.match(/\b(1[01]\d\d)\b/)?.[1] ?? q.match(/^([1-9]\d{3})( ?[a-z]{2})?$/)?.[1];
  const zone = pc ? D.zones.find(z => z[0] === pc) : D.zones.find(z => plain(z[1]).split(' ').some(w => w.length > 5 && q.includes(w)));
  if (has(/allerg|gluten|lactose|noten|\bnuts?\b|coeliak|celiac/)) return { t: P('Over allergenen wil ik je geen verkeerd antwoord geven. Bel ons even, dan kijkt de keuken met je mee.', 'I do not want to give you a wrong answer about allergens. Please call us and the kitchen will help you.'), acts: [aCall()] };
  if (has(/halal|varken|\bpork/)) return { t: P('Ons vlees is halal, behalve de gerechten die op het menu ‘Niet halal’ heten. Daar zit varkensvlees in:', 'Our meat is halal, except the dishes marked “Not halal” on the menu. Those contain pork:'), list: D.menu.flatMap(s => s.i).filter(i => i.h).map(i => i.n), acts: [{ t: P('Meer over halal', 'View the menu'), href: LINK.halal() }] };
  if (has(/vegan|plantaardig/)) return { t: P('Of een gerecht helemaal veganistisch is, weet ik niet zeker. Bel ons even. Dit zijn onze vegetarische pizza’s:', 'I am not sure whether a dish is fully vegan. Please call us. These are our vegetarian pizzas:'), list: veg(), acts: [aCall(), aMenu()] };
  if (has(/vegetari|vega\b|zonder vlees|without meat/)) return { t: P('Ja, dit zijn onze vegetarische pizza’s:', 'Yes, these are our vegetarian pizzas:'), list: veg(), acts: [aMenu()] };
  if (has(/reserv|\btafel|\btable|\bbook/)) return { t: P('Dat kan hier meteen via TheFork: kies je dag, tijd en aantal personen.', 'You can do that right here through TheFork: pick your day, time and number of guests.'), acts: [aRes(), aCall()] };
  if (has(/cater|feest|verjaardag|bedrijf|party|birthday|borrel|groep|group/)) return { t: P('We verzorgen catering voor feesten, verjaardagen en bedrijven. Kom je liever eten met een groep? Vraag dan hier een tafel aan of bel ons.', 'We cater for parties, birthdays and companies. Prefer to dine with a group? Request a table here or call us.'), acts: [{ t: 'Catering', href: LINK.cat() }, aRes(), aCall()] };
  if (zone && !has(/adres|address|waar zit/)) return { t: P(`Ja, we bezorgen in ${zone[0]} (${zone[1]}). Bestellen kan vanaf ${zone[2]}, de bezorgkosten zijn ${zone[3]}${/€/.test(zone[4]) ? ` en vanaf ${zone[4]} bezorgen we gratis` : ''}. In de bestelwinkel staan altijd de actuele bedragen.`, `Yes, we deliver to ${zone[0]} (${zone[1]}). Minimum order ${zone[2]}, delivery ${zone[3]}${/€/.test(zone[4]) ? `, free from ${zone[4]}` : ''}. Our online shop always shows the current amounts.`), acts: [aOrder()] };
  if (has(/hoe lang|how long|hoe snel/) && has(/bezorg|lever|deliver|duurt/)) return { t: P('Hoe lang het duurt hangt af van de drukte en je adres. Bel ons even voor de tijd van nu.', 'That depends on how busy we are and on your address. Call us for the current time.'), acts: [aCall(), aOrder()] };
  if (pc) return { t: P(`Postcode ${pc} staat niet in ons bezorggebied. Afhalen kan natuurlijk wel, of bel ons om het te vragen.`, `Postcode ${pc} is not in our delivery area. You can pick up your order, or call us to ask.`), acts: [aCall(), aOrder()] };
  if (has(/bezorg|lever|deliver|brengen|thuis/)) return { t: P(`We bezorgen in Amstelveen, Buitenveldert, de Zuidas, Willemspark en de Stadionbuurt. Bezorgtijden: ${D.deliveryHours} Typ je postcode, bijvoorbeeld 1181, dan zie je het minimum en de kosten.`, `We deliver in Amstelveen, Buitenveldert, Zuidas, Willemspark and Stadionbuurt. Delivery hours: ${enHours(D.deliveryHours)} Type your postcode, for example 1181, to see the minimum and the fee.`), acts: [aOrder(), { t: P('Meer over bezorgen', 'More about delivery'), href: LINK.del() }] };
  if (has(/bestel|afhal|ophalen|order|pick ?up|take ?away/)) return { t: P('Bestellen voor afhalen of bezorgen kan in onze online bestelwinkel, of bel ons.', 'Order for pick-up or delivery in our online shop, or call us.'), acts: [aOrder(), aCall()] };
  if (has(/betal|pinnen|\bpin\b|contant|ideal|\bpay|cash|card/)) return { t: P(`In de online bestelwinkel betaal je met ${D.payment.replace(' | ', ' of ')}. Hoe je in het restaurant kunt betalen weet ik niet zeker; bel ons even als je dat vooraf wilt weten.`, `In our online shop you pay with ${D.payment.replace(' | ', ' or ')}. I am not sure about payment options in the restaurant; please call us if you want to know beforehand.`), acts: [aCall()] };
  if (has(/\bopen|gesloten|dicht|closed|opening|hoe laat|\buur\b|what time|hours|sluit|maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag|zondag|monday|tuesday|wednesday|thursday|friday|saturday|sunday|vandaag|today/)) {
    const day = D.hours.find(h => q.includes(h.day.toLowerCase()) || q.includes(h.schema.toLowerCase()));
    if (day) return { t: P(`Op ${day.day.toLowerCase()} zijn we open van ${day.open} tot ${day.close}.`, `On ${day.schema} we are open from ${day.open} to ${day.close}.`), acts: [aRes()] };
    if (has(/maandag|monday/)) { const sp = D.special.find(x => x.date >= ams().iso && weekday(x.date) === 'Monday' && !x.closed); return { t: P('Op maandag zijn we gesloten.', 'We are closed on Mondays.') + (sp ? P(` Uitzondering: ${sp.label}, open ${sp.open}–${sp.close}.`, ` Exception: ${sp.date}, open ${sp.open}–${sp.close}.`) : '') }; }
    return { t: openNow(), list: [...D.hours.map(h => `${dayName(h)}: ${h.open}–${h.close}`), P('Maandag: gesloten', 'Monday: closed')], acts: [aRes()] };
  }
  if (has(/parke|parking|\bpark\b/)) return { t: P(D.parking, 'You can park near the restaurant.') + ' ' + D.address + '.', acts: [{ t: 'Route', href: D.maps }] };
  if (has(/adres|address|waar|where|route|locatie|location/)) return { t: P('Je vindt ons op ', 'You will find us at ') + D.address + '.', acts: [{ t: 'Route', href: D.maps }, { t: 'Contact', href: LINK.contact() }] };
  if (has(/telefoon|\bbel|nummer|\bmail|contact|phone|call/)) return { t: P(`Bel ${D.phoneText} of mail ${D.email}.`, `Call ${D.phoneText} or email ${D.email}.`), acts: [aCall()] };
  if (has(/kapsalon/)) return { t: P('Kapsalon staat niet op onze kaart. Shoarma hebben we wel:', 'Kapsalon is not on our menu. We do serve shawarma:'), list: findDishes('shoarma').slice(0, 6).map(line), acts: [aMenu()] };
  if (has(/sinds|hoe lang|bestaan|familie|since|history|eigenaar|owner/)) return { t: P(`Telepizza Amstelveen is een familiebedrijf en zit hier sinds ${D.since}.`, `Telepizza Amstelveen is a family business, here since ${D.since}.`) };
  if (has(/^(hoi|hallo|hey|hi|hello|goede?n?|dag|ciao)\b/) && q.split(' ').length < 4) return { t: P('Ciao! Waar kan ik je mee helpen?', 'Ciao! How can I help?') };
  if (has(/bedankt|dank|thanks|thank/)) return { t: P('Graag gedaan. Tot snel bij Telepizza!', 'You’re welcome. See you soon at Telepizza!') };
  const cat = CATS.find(([r]) => r.test(q));
  const only = q.split(' ').filter(w => w.length > 2 && !stop.has(w));
  if (cat && only.length <= 1) { const s = D.menu.filter(m => cat[1].test(m.s)); if (s.length) return { t: s.map(m => m.s).join(P(' en ', ' and ')) + P(' op onze kaart:', ' on our menu:'), list: s.flatMap(m => m.i).slice(0, 8).map(line), acts: [aMenu()] }; }
  if (has(/^(pizzas?|menu|kaart|wat is er|welke pizzas?)( |$)/) && only.length <= 1) return { t: P('We hebben meer dan dertig pizza’s, en ook pasta, grillgerechten, shoarma en burgers. Typ een gerecht, dan zoek ik de prijs op.', 'We have over thirty pizzas, plus pasta, grill dishes, shawarma and burgers. Type a dish and I will look up the price.'), acts: [aMenu(), aOrder()] };
  const found = findDishes(q.replace(/shawarma/g, 'shoarma'));
  if (found.length === 1) return { t: line(found[0]) + (found[0].d ? '. ' + found[0].d + '.' : ''), acts: [aMenu(), aOrder()] };
  if (found.length) return { t: P('Dit vond ik op onze kaart:', 'This is what I found on our menu:'), list: found.slice(0, 6).map(line), acts: [aMenu(), aOrder()] };
  return { t: P('Dat weet ik niet zeker, en ik wil je niets verkeerds vertellen. Ons team helpt je graag.', 'I am not sure about that and I do not want to tell you something wrong. Our team is happy to help.'), acts: [aCall(), { t: 'Contact', href: LINK.contact() }] };
}
const veg = () => (D.menu.find(s => /^Vegetarische/.test(s.s))?.i ?? []).map(line);

function chat(pane: HTMLElement) {
  const log = el('div', { class: 'as-log', role: 'log', 'aria-live': 'polite', tabindex: '0', 'aria-label': t.ask });
  const input = el('input', { type: 'text', maxlength: 200, enterkeyhint: 'send', autocomplete: 'off', 'aria-label': t.ask, placeholder: P('Typ je vraag…', 'Type your question…') });
  const bot = (r: Reply) => {
    const b = el('div', { class: 'as-b' }, el('p', {}, r.t));
    if (r.list?.length) b.append(el('ul', {}, ...r.list.map(x => el('li', {}, x))));
    if (r.acts?.length) b.append(el('div', { class: 'as-acts' }, ...r.acts.map(a => a.reserve ? el('button', { type: 'button', onclick: () => show('res') }, a.t) : a.ask ? el('button', { type: 'button', onclick: () => ask(a.ask!) }, a.t) : el('a', { href: a.href }, a.t))));
    log.append(b); b.scrollIntoView({ block: 'nearest' });
  };
  const ask = (s: string) => { s = s.trim(); if (!s) return; log.append(el('div', { class: 'as-me' }, s)); bot(answer(s)); input.value = ''; };
  pane.replaceChildren(log, el('form', { class: 'as-ask', onsubmit: (e: Event) => { e.preventDefault(); ask(input.value); } }, input, el('button', { type: 'submit', 'aria-label': P('Versturen', 'Send') }, '↑')));
  const c = (nl: string, en: string): Act => ({ t: P(nl, en), ask: P(nl, en) });
  bot({ t: P('Ciao! Ik ben de digitale hulp van Telepizza. Vraag me iets over het menu, de prijzen, openingstijden of bezorgen.', 'Ciao! I am Telepizza’s digital assistant. Ask me about the menu, prices, opening hours or delivery.'), acts: [c('Zijn jullie nu open?', 'Are you open now?'), c('Bezorgen jullie bij mij?', 'Do you deliver to me?'), c('Is het vlees halal?', 'Is the meat halal?'), c('Wat is vegetarisch?', 'What is vegetarian?')] });
}

const mafix = () => el('a', { href: 'https://mafix.nl/', target: '_blank', rel: 'noopener' }, 'Mafix');

/* ---------- Venster ---------- */
let panes: Record<'res' | 'ask', HTMLElement>, tabs: Record<'res' | 'ask', HTMLButtonElement>;
function build() {
  document.head.append(el('style', {}, css));
  const chatOn = !!t.ask;
  panes = { res: el('div', { class: 'as-pane as-fork', id: 'as-res', role: chatOn ? 'tabpanel' : undefined, 'aria-labelledby': 'as-t-res' }), ask: el('div', { class: 'as-pane as-chat', id: 'as-ask', role: 'tabpanel', 'aria-labelledby': 'as-t-ask' }) };
  const tab = (k: 'res' | 'ask', label: string) => el('button', { type: 'button', role: 'tab', id: 'as-t-' + k, 'aria-controls': 'as-' + k, onclick: () => show(k), onkeydown: (e: Event) => { if (/Arrow(Left|Right)/.test((e as KeyboardEvent).key)) { const o = k === 'res' ? 'ask' : 'res'; show(o); tabs[o].focus(); } } }, label);
  tabs = { res: tab('res', t.res), ask: tab('ask', t.ask) };
  box = el('section', { class: 'as', role: 'dialog', 'aria-label': t.title, hidden: true, onkeydown: (e: Event) => { if ((e as KeyboardEvent).key === 'Escape') close(); } },
    el('header', {}, chatOn ? el('div', { class: 'as-tabs', role: 'tablist' }, tabs.res, tabs.ask) : el('h2', { id: 'as-t-res' }, t.res), el('button', { type: 'button', class: 'as-x', 'aria-label': t.close, onclick: close }, '×')),
    panes.res, panes.ask, el('footer', {}, t.by + ' ', mafix()));
  document.body.append(box);
  if (chatOn) chat(panes.ask);
}
function show(k: 'res' | 'ask') {
  for (const x of ['res', 'ask'] as const) { panes[x].hidden = x !== k; tabs[x].setAttribute('aria-selected', String(x === k)); tabs[x].tabIndex = x === k ? 0 : -1; }
  if (k === 'res') loadFork(panes.res);
}
function close() { box.hidden = true; document.documentElement.classList.remove('as-open'); last?.focus({ preventScroll: true }); }

async function ready() {
  if (D) return;
  const l = document.documentElement.lang.slice(0, 2); lang = (l in T ? l : 'en') as Lang; t = T[lang];
  D = await (await fetch('/assist-data.json')).json();
  build();
}

/* ---------- Kaartje dat vanzelf uitklapt: één klik en je ziet de vrije tijden van TheFork ---------- */
let card: HTMLElement | null = null;
const seen = () => { try { sessionStorage.setItem('tp-peek', '1'); } catch { /* geen opslag */ } };
function unpeek() { card?.remove(); card = null; document.documentElement.classList.remove('as-peeking'); }
export async function peek() {
  await ready();
  const pop = document.getElementById('nlpop');
  if (card || !box.hidden || document.querySelector('.burger[open]') || (pop && !pop.hidden)) return;
  seen();
  card = el('section', { class: 'as as-peek', 'aria-label': t.title2, onkeydown: (e: Event) => { if ((e as KeyboardEvent).key === 'Escape') unpeek(); } },
    el('header', {}, el('h2', {}, t.title2), el('button', { type: 'button', class: 'as-x', 'aria-label': t.close, onclick: unpeek }, '×')),
    el('div', { class: 'as-pb' }, el('p', {}, t.peekT), el('button', { type: 'button', class: 'as-go', onclick: () => open('res', null) }, t.peekB)),
    el('footer', {}, t.by + ' ', mafix()));
  document.body.append(card); document.documentElement.classList.add('as-peeking');
}

export async function open(k: 'res' | 'ask', from: HTMLElement | null) {
  await ready(); unpeek(); seen();
  if (from) last = from;
  box.hidden = false; document.documentElement.classList.add('as-open'); show(k);
  (k === 'ask' && matchMedia('(min-width:700px)').matches ? panes.ask.querySelector('input') : box.querySelector<HTMLElement>('.as-x'))?.focus({ preventScroll: true });
}
