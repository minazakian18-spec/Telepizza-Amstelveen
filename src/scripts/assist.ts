// Venster rechtsonder: tafel reserveren (eigen formulier) en vragen stellen.
// Wordt pas geladen als iemand het opent. Antwoorden komen alleen uit assist-data.json (site.ts en menu.ts):
// er wordt niets verzonnen en vragen worden nergens naartoe gestuurd of bewaard.
import css from './assist.css?inline';

type Item = { n: string; p: string; d: string; h: number };
type Data = {
  phone: string; phoneText: string; email: string; order: string; maps: string; address: string; since: number; parking: string;
  hours: { day: string; schema: string; open: string; close: string }[];
  special: { date: string; label: string; open?: string; close?: string; closed?: boolean }[];
  last: string; max: number; days: number; zones: string[][]; deliveryHours: string; payment: string; menu: { s: string; i: Item[] }[];
};
type Act = { t: string; href?: string; ask?: string; reserve?: boolean };
type Reply = { t: string; list?: string[]; acts?: Act[] };

const T = {
  nl: { title2: 'Reserveer een tafel', moreT: 'Andere dag of tijd', title: 'Telepizza Amstelveen', res: 'Reserveren', ask: 'Stel een vraag', close: 'Sluiten', persons: 'Personen', less: 'Eén persoon minder', more: 'Eén persoon meer', date: 'Datum', other: 'Andere datum', time: 'Tijd', closed: 'dicht', today: 'Vandaag', none: 'Voor deze dag zijn er online geen tijden meer. Kies een andere dag of bel ons.', isClosed: 'Op deze dag zijn we gesloten.', back: 'Terug', name: 'Naam', phone: 'Telefoonnummer', email: 'E-mailadres', note: 'Opmerking (niet verplicht)', noteP: 'Bijvoorbeeld: we vieren een verjaardag', send: 'Reservering aanvragen', busy: 'Bezig met versturen…', privacy: 'We gebruiken je gegevens alleen voor deze reservering.', privacyL: 'Privacy', ok: 'Je aanvraag is verstuurd', okT: 'We nemen contact met je op om je reservering te bevestigen. Pas daarna staat je tafel vast.', fail: 'Het versturen is niet gelukt. Bel ons even, dan regelen we het direct:', bad: 'Controleer de rood gemarkeerde velden.', many: 'Groter gezelschap? Bel ons:', p: 'personen', p1: 'persoon', by: 'Mede mogelijk gemaakt door', at: 'om' },
  en: { title2: 'Book a table', moreT: 'Other day or time', title: 'Telepizza Amstelveen', res: 'Book a table', ask: 'Ask a question', close: 'Close', persons: 'Guests', less: 'One guest fewer', more: 'One guest more', date: 'Date', other: 'Other date', time: 'Time', closed: 'closed', today: 'Today', none: 'No more online times for this day. Pick another day or call us.', isClosed: 'We are closed on this day.', back: 'Back', name: 'Name', phone: 'Phone number', email: 'Email address', note: 'Note (optional)', noteP: 'For example: we are celebrating a birthday', send: 'Request booking', busy: 'Sending…', privacy: 'We only use your details for this booking.', privacyL: 'Privacy', ok: 'Your request has been sent', okT: 'We will contact you to confirm your booking. Your table is only final after that.', fail: 'Sending failed. Please call us and we will arrange it right away:', bad: 'Please check the fields marked in red.', many: 'Larger group? Call us:', p: 'guests', p1: 'guest', by: 'Made possible by', at: 'at' },
  de: { title2: 'Tisch reservieren', moreT: 'Anderer Tag oder andere Zeit', title: 'Telepizza Amstelveen', res: 'Tisch reservieren', ask: '', close: 'Schließen', persons: 'Personen', less: 'Eine Person weniger', more: 'Eine Person mehr', date: 'Datum', other: 'Anderes Datum', time: 'Uhrzeit', closed: 'zu', today: 'Heute', none: 'Für diesen Tag gibt es online keine Zeiten mehr. Wählen Sie einen anderen Tag oder rufen Sie uns an.', isClosed: 'An diesem Tag haben wir geschlossen.', back: 'Zurück', name: 'Name', phone: 'Telefonnummer', email: 'E-Mail-Adresse', note: 'Anmerkung (optional)', noteP: 'Zum Beispiel: Wir feiern einen Geburtstag', send: 'Reservierung anfragen', busy: 'Wird gesendet…', privacy: 'Wir verwenden Ihre Daten nur für diese Reservierung.', privacyL: 'Datenschutz', ok: 'Ihre Anfrage wurde gesendet', okT: 'Wir melden uns, um Ihre Reservierung zu bestätigen. Erst danach ist Ihr Tisch fest gebucht.', fail: 'Das Senden hat nicht geklappt. Bitte rufen Sie uns an:', bad: 'Bitte prüfen Sie die rot markierten Felder.', many: 'Größere Gruppe? Rufen Sie uns an:', p: 'Personen', p1: 'Person', by: 'Mit Unterstützung von', at: 'um' },
  fr: { title2: 'Réserver une table', moreT: 'Autre jour ou autre heure', title: 'Telepizza Amstelveen', res: 'Réserver une table', ask: '', close: 'Fermer', persons: 'Personnes', less: 'Une personne de moins', more: 'Une personne de plus', date: 'Date', other: 'Autre date', time: 'Heure', closed: 'fermé', today: 'Aujourd’hui', none: 'Plus d’horaires en ligne pour ce jour. Choisissez un autre jour ou appelez-nous.', isClosed: 'Nous sommes fermés ce jour-là.', back: 'Retour', name: 'Nom', phone: 'Téléphone', email: 'Adresse e-mail', note: 'Remarque (facultatif)', noteP: 'Par exemple : nous fêtons un anniversaire', send: 'Demander la réservation', busy: 'Envoi en cours…', privacy: 'Vos données servent uniquement à cette réservation.', privacyL: 'Confidentialité', ok: 'Votre demande est envoyée', okT: 'Nous vous contacterons pour confirmer votre réservation. Votre table n’est définitive qu’après cela.', fail: 'L’envoi a échoué. Appelez-nous, nous nous en occupons :', bad: 'Vérifiez les champs marqués en rouge.', many: 'Un plus grand groupe ? Appelez-nous :', p: 'personnes', p1: 'personne', by: 'Rendu possible par', at: 'à' },
  it: { title2: 'Prenota un tavolo', moreT: 'Altro giorno o orario', title: 'Telepizza Amstelveen', res: 'Prenota un tavolo', ask: '', close: 'Chiudi', persons: 'Persone', less: 'Una persona in meno', more: 'Una persona in più', date: 'Data', other: 'Altra data', time: 'Ora', closed: 'chiuso', today: 'Oggi', none: 'Nessun orario online per questo giorno. Scegli un altro giorno o chiamaci.', isClosed: 'In questo giorno siamo chiusi.', back: 'Indietro', name: 'Nome', phone: 'Telefono', email: 'Indirizzo e-mail', note: 'Nota (facoltativa)', noteP: 'Per esempio: festeggiamo un compleanno', send: 'Richiedi prenotazione', busy: 'Invio in corso…', privacy: 'Usiamo i tuoi dati solo per questa prenotazione.', privacyL: 'Privacy', ok: 'La tua richiesta è stata inviata', okT: 'Ti contatteremo per confermare la prenotazione. Solo dopo il tavolo è definitivo.', fail: 'Invio non riuscito. Chiamaci e ci pensiamo noi:', bad: 'Controlla i campi segnati in rosso.', many: 'Gruppo più grande? Chiamaci:', p: 'persone', p1: 'persona', by: 'Reso possibile da', at: 'alle' },
  es: { title2: 'Reservar mesa', moreT: 'Otro día u otra hora', title: 'Telepizza Amstelveen', res: 'Reservar mesa', ask: '', close: 'Cerrar', persons: 'Personas', less: 'Una persona menos', more: 'Una persona más', date: 'Fecha', other: 'Otra fecha', time: 'Hora', closed: 'cerrado', today: 'Hoy', none: 'No quedan horas en línea para este día. Elige otro día o llámanos.', isClosed: 'Este día estamos cerrados.', back: 'Volver', name: 'Nombre', phone: 'Teléfono', email: 'Correo electrónico', note: 'Nota (opcional)', noteP: 'Por ejemplo: celebramos un cumpleaños', send: 'Solicitar reserva', busy: 'Enviando…', privacy: 'Solo usamos tus datos para esta reserva.', privacyL: 'Privacidad', ok: 'Tu solicitud se ha enviado', okT: 'Te contactaremos para confirmar la reserva. Solo entonces tu mesa es definitiva.', fail: 'No se pudo enviar. Llámanos y lo arreglamos:', bad: 'Revisa los campos marcados en rojo.', many: '¿Grupo más grande? Llámanos:', p: 'personas', p1: 'persona', by: 'Hecho posible por', at: 'a las' },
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
const slots = (D: Data, iso: string) => {
  const h = dayHours(D, iso), now = ams(); if (!h) return [];
  const out: string[] = [];
  for (let m = 0; m < 1440; m += 30) {
    const t = `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
    if (t >= h.open && t <= D.last && (iso > now.iso || t > now.hm)) out.push(t);
  }
  return out;
};

let D: Data, lang: Lang, t: (typeof T)[Lang], box: HTMLElement, last: HTMLElement | null = null;
const state = { persons: 2, date: '', time: '' };
const long = (iso: string) => noon(iso).toLocaleDateString(lang === 'en' ? 'en-GB' : lang, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
const track = (n: string) => { const w = window as unknown as { gtag?: (...a: unknown[]) => void; __tpGa?: number }; if (w.gtag && w.__tpGa) w.gtag('event', n, { page_location: location.href }); };
const tel = () => el('a', { href: 'tel:' + D.phone }, D.phoneText);

/* ---------- Reserveren ---------- */
function stepWhen(pane: HTMLElement) {
  const today = ams().iso, max = addDays(today, D.days);
  if (!state.date || state.date < today) { state.date = today; for (let i = 0; i < 14 && slots(D, state.date).length < 4; i++) state.date = addDays(state.date, 1); }
  const count = el('output', { 'aria-live': 'polite' }, '');
  const big = el('p', { class: 'as-hint' }, t.many + ' ', tel());
  const setN = (n: number) => { state.persons = Math.min(D.max, Math.max(1, n)); count.textContent = `${state.persons} ${state.persons === 1 ? t.p1 : t.p}`; minus.disabled = state.persons === 1; plus.disabled = state.persons === D.max; big.hidden = state.persons < D.max; };
  const minus = el('button', { type: 'button', 'aria-label': t.less, onclick: () => setN(state.persons - 1) }, '−');
  const plus = el('button', { type: 'button', 'aria-label': t.more, onclick: () => setN(state.persons + 1) }, '+');
  const days = el('div', { class: 'as-days', role: 'group', 'aria-label': t.date });
  const times = el('div', { class: 'as-times', role: 'group', 'aria-label': t.time });
  const other = el('input', { type: 'date', min: today, max, 'aria-label': t.other, onchange: () => { if (other.value && other.value >= today && other.value <= max) { state.date = other.value; state.time = ''; draw(); } } });
  const draw = () => {
    days.replaceChildren(...[...Array(14)].map((_, i) => {
      const iso = addDays(today, i), free = slots(D, iso).length > 0, d = noon(iso), o = (x: Intl.DateTimeFormatOptions) => d.toLocaleDateString(lang === 'en' ? 'en-GB' : lang, { ...x, timeZone: 'UTC' });
      return el('button', { type: 'button', disabled: !free, 'aria-pressed': String(iso === state.date), 'aria-label': long(iso) + (free ? '' : ', ' + t.closed), onclick: () => { state.date = iso; state.time = ''; draw(); days.querySelector<HTMLElement>('[aria-pressed=true]')?.focus(); } },
        el('small', {}, i === 0 ? t.today : o({ weekday: 'short' })), el('b', {}, o({ day: 'numeric' })), el('small', {}, free ? o({ month: 'short' }) : t.closed));
    }));
    other.value = state.date;
    const s = slots(D, state.date);
    times.replaceChildren(...(s.length ? s.map(x => el('button', { type: 'button', 'aria-pressed': String(x === state.time), onclick: () => { state.time = x; stepWho(pane); } }, x)) : [el('p', { class: 'as-hint' }, (dayHours(D, state.date) ? t.none : t.isClosed) + ' ', tel())]));
  };
  pane.replaceChildren(
    el('div', { class: 'as-row' }, el('h3', {}, t.persons), el('div', { class: 'as-step' }, minus, count, plus)), big,
    el('div', { class: 'as-row' }, el('h3', {}, t.date), el('label', { class: 'as-other' }, el('span', {}, t.other), other)), days,
    el('h3', {}, t.time), times);
  setN(state.persons); draw();
  pane.scrollTop = 0;
}

const kept: Record<string, string> = {};
function stepWho(pane: HTMLElement) {
  const msg = el('p', { class: 'as-msg', role: 'alert' });
  const field = (name: string, label: string, type: string, ac: string, ph = '') => {
    const i = name === 'note' ? el('textarea', { name, rows: 2, maxlength: 500, placeholder: ph }) : el('input', { name, type, autocomplete: ac, required: true, maxlength: name === 'email' ? 120 : 80 });
    i.value = kept[name] ?? '';
    i.addEventListener('input', () => { kept[name] = i.value; i.removeAttribute('aria-invalid'); msg.textContent = ''; });
    return el('label', { class: 'as-f' }, el('span', {}, label), i);
  };
  const send = el('button', { type: 'submit', class: 'as-go' }, t.send);
  const trap = el('input', { name: 'website', tabindex: '-1', autocomplete: 'off', 'aria-hidden': 'true', class: 'as-hp' });
  const form = el('form', { novalidate: true, onsubmit: async (e: Event) => {
    e.preventDefault();
    const v = (n: string) => ((form.elements.namedItem(n) as HTMLInputElement).value || '').trim();
    const bad = [v('name').length < 2 && 'name', !/^[0-9+() .\-]{8,30}$/.test(v('phone')) && 'phone', !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email')) && 'email'].filter(Boolean) as string[];
    for (const n of ['name', 'phone', 'email']) (form.elements.namedItem(n) as HTMLElement).toggleAttribute('aria-invalid', false);
    if (bad.length) { bad.forEach(n => (form.elements.namedItem(n) as HTMLElement).setAttribute('aria-invalid', 'true')); msg.textContent = t.bad; (form.elements.namedItem(bad[0]) as HTMLElement).focus(); return; }
    msg.textContent = ''; send.disabled = true; send.textContent = t.busy;
    let ok = false;
    try {
      const r = await fetch('/reserveren.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...state, name: v('name'), phone: v('phone'), email: v('email'), note: v('note'), website: trap.value, lang }), signal: AbortSignal.timeout(20000) });
      ok = r.ok && (await r.json()).ok === true;
    } catch { ok = false; }
    if (ok) { track('reservation_request'); done(pane); return; }
    send.disabled = false; send.textContent = t.send; msg.replaceChildren(t.fail + ' ', tel());
  } },
    el('p', { class: 'as-sum' }, el('b', {}, `${long(state.date)} ${t.at} ${state.time}`), ` · ${state.persons} ${state.persons === 1 ? t.p1 : t.p}`, el('button', { type: 'button', class: 'as-link', onclick: () => stepWhen(pane) }, t.back)),
    field('name', t.name, 'text', 'name'), field('phone', t.phone, 'tel', 'tel'), field('email', t.email, 'email', 'email'), field('note', t.note, 'text', 'off', t.noteP), trap,
    el('p', { class: 'as-hint' }, t.privacy + ' ', el('a', { href: lang === 'nl' ? '/privacy/' : '/en/privacy/' }, t.privacyL)), msg, el('div', { class: 'as-foot' }, send));
  pane.replaceChildren(form); pane.scrollTop = 0;
  if (matchMedia('(min-width:700px)').matches) (form.elements.namedItem('name') as HTMLElement).focus();
}
function done(pane: HTMLElement) {
  const h = el('h3', { tabindex: '-1' }, t.ok);
  pane.replaceChildren(el('div', { class: 'as-done' }, el('span', { class: 'as-check', 'aria-hidden': 'true' }, '✓'), h, el('p', {}, el('b', {}, `${long(state.date)} ${t.at} ${state.time}`), ` · ${state.persons} ${state.persons === 1 ? t.p1 : t.p}`), el('p', {}, t.okT), el('p', {}, tel())));
  state.time = ''; h.focus();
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
  if (has(/reserv|\btafel|\btable|\bbook/)) return { t: P('Dat kan hier meteen: kies je datum, tijd en aantal personen.', 'You can do that right here: pick your date, time and number of guests.'), acts: [aRes(), aCall()] };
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
  panes = { res: el('div', { class: 'as-pane', id: 'as-res', role: chatOn ? 'tabpanel' : undefined, 'aria-labelledby': 'as-t-res' }), ask: el('div', { class: 'as-pane as-chat', id: 'as-ask', role: 'tabpanel', 'aria-labelledby': 'as-t-ask' }) };
  const tab = (k: 'res' | 'ask', label: string) => el('button', { type: 'button', role: 'tab', id: 'as-t-' + k, 'aria-controls': 'as-' + k, onclick: () => show(k), onkeydown: (e: Event) => { if (/Arrow(Left|Right)/.test((e as KeyboardEvent).key)) { const o = k === 'res' ? 'ask' : 'res'; show(o); tabs[o].focus(); } } }, label);
  tabs = { res: tab('res', t.res), ask: tab('ask', t.ask) };
  box = el('section', { class: 'as', role: 'dialog', 'aria-label': t.title, hidden: true, onkeydown: (e: Event) => { if ((e as KeyboardEvent).key === 'Escape') close(); } },
    el('header', {}, chatOn ? el('div', { class: 'as-tabs', role: 'tablist' }, tabs.res, tabs.ask) : el('h2', { id: 'as-t-res' }, t.res), el('button', { type: 'button', class: 'as-x', 'aria-label': t.close, onclick: close }, '×')),
    panes.res, panes.ask, el('footer', {}, t.by + ' ', mafix()));
  document.body.append(box);
  stepWhen(panes.res); if (chatOn) chat(panes.ask);
}
function show(k: 'res' | 'ask') {
  for (const x of ['res', 'ask'] as const) { panes[x].hidden = x !== k; tabs[x].setAttribute('aria-selected', String(x === k)); tabs[x].tabIndex = x === k ? 0 : -1; }
}
function close() { box.hidden = true; document.documentElement.classList.remove('as-open'); last?.focus({ preventScroll: true }); }

async function ready() {
  if (D) return;
  const l = document.documentElement.lang.slice(0, 2); lang = (l in T ? l : 'en') as Lang; t = T[lang];
  D = await (await fetch('/assist-data.json')).json();
  build();
}

/* ---------- Kaartje dat vanzelf uitklapt: aantal personen en meteen een tijd ---------- */
let card: HTMLElement | null = null;
const seen = () => { try { sessionStorage.setItem('tp-peek', '1'); } catch { /* geen opslag */ } };
function unpeek() { card?.remove(); card = null; document.documentElement.classList.remove('as-peeking'); }
export async function peek() {
  await ready();
  const pop = document.getElementById('nlpop');
  if (card || !box.hidden || document.querySelector('.burger[open]') || (pop && !pop.hidden)) return;
  const today = ams().iso, days: string[] = [];
  for (let i = 0; i < 14 && days.length < 4; i++) { const d = addDays(today, i); if (slots(D, d).length) days.push(d); }
  if (!days.length) return;
  seen();
  // Laat op de avond zijn er vandaag bijna geen tijden meer: begin dan bij de volgende dag.
  let day = slots(D, days[0]).length < 4 && days[1] ? days[1] : days[0];
  const go = (time: string) => { state.date = day; state.time = time; unpeek(); open('res', null); if (time) stepWho(panes.res); else stepWhen(panes.res); };
  const fmt = (iso: string) => iso === today ? t.today : noon(iso).toLocaleDateString(lang === 'en' ? 'en-GB' : lang, { weekday: 'short', day: 'numeric', timeZone: 'UTC' });
  const count = el('output', { 'aria-live': 'polite' }, ''), row = el('div', { class: 'as-pd', role: 'group', 'aria-label': t.date }), times = el('div', { class: 'as-times', role: 'group', 'aria-label': t.time });
  const setN = (n: number) => { state.persons = Math.min(D.max, Math.max(1, n)); count.textContent = `${state.persons} ${state.persons === 1 ? t.p1 : t.p}`; minus.disabled = state.persons === 1; plus.disabled = state.persons === D.max; };
  const minus = el('button', { type: 'button', 'aria-label': t.less, onclick: () => setN(state.persons - 1) }, '−'), plus = el('button', { type: 'button', 'aria-label': t.more, onclick: () => setN(state.persons + 1) }, '+');
  const draw = () => {
    row.replaceChildren(...days.map(d => el('button', { type: 'button', 'aria-pressed': String(d === day), 'aria-label': fmt(d) + ', ' + long(d), onclick: () => { day = d; draw(); row.querySelector<HTMLElement>('[aria-pressed=true]')?.focus({ preventScroll: true }); } }, fmt(d))));
    // Etenstijd eerst; is die voorbij, dan de tijden die er nog zijn.
    const all = slots(D, day), eve = all.filter(x => x >= '17:30');
    times.replaceChildren(...(eve.length ? eve : all).slice(0, 8).map(x => el('button', { type: 'button', onclick: () => go(x) }, x)));
  };
  card = el('section', { class: 'as as-peek', 'aria-label': t.title2, onkeydown: (e: Event) => { if ((e as KeyboardEvent).key === 'Escape') unpeek(); } },
    el('header', {}, el('h2', {}, t.title2), el('button', { type: 'button', class: 'as-x', 'aria-label': t.close, onclick: unpeek }, '×')),
    el('div', { class: 'as-pb' }, el('div', { class: 'as-row' }, el('h3', {}, t.persons), el('div', { class: 'as-step' }, minus, count, plus)), row, times, el('button', { type: 'button', class: 'as-link', onclick: () => go('') }, t.moreT)),
    el('footer', {}, t.by + ' ', mafix()));
  setN(state.persons); draw();
  document.body.append(card); document.documentElement.classList.add('as-peeking');
}

export async function open(k: 'res' | 'ask', from: HTMLElement | null) {
  await ready(); unpeek(); seen();
  if (from) last = from;
  box.hidden = false; document.documentElement.classList.add('as-open'); show(k);
  (k === 'ask' && matchMedia('(min-width:700px)').matches ? panes.ask.querySelector('input') : box.querySelector<HTMLElement>('.as-x'))?.focus({ preventScroll: true });
}
