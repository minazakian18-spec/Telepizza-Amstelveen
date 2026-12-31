// Markdown-versies voor AI-agents (Accept: text/markdown, zie public/.htaccess) en de gegevens voor de WebMCP-tools.
// Alles komt uit src/data, zodat uren, prijzen en links nooit afwijken van de gewone pagina's.
import { site, fullAddress } from '../data/site';
import { menu, type Item } from '../data/menu';

export const menuPath = '/menu-italiaans-restaurant-amstelveen/';
const eur = (p: number) => '€ ' + p.toFixed(2).replace('.', ',');
export const priceOf = (i: Item) => i.priceText ?? (i.price != null ? eur(i.price) : '');
const list = (rows: (string | null | false | undefined)[]) => rows.filter(Boolean).map(r => `- ${r}`).join('\n');

export const homeMd = () => {
  // Bij het bouwen vallen voorbije uitzonderingen weg.
  const today = new Date().toISOString().slice(0, 10);
  const special = site.specialHours.filter(s => s.date >= today);
  return `# ${site.name}

> Italiaans restaurant en pizzeria in Amstelveen sinds ${site.foundingYear}. Pizza, pasta, steaks van de grill, shoarma en desserts: eet aan tafel, haal af of laat bezorgen.

## Contact

${list([`Adres: ${fullAddress}`, `Telefoon: ${site.phoneDisplay}`, `E-mail: ${site.email}`, `[Route](${site.mapsUrl})`])}

## Openingstijden

${list(['Maandag: gesloten', ...site.hours.map(h => `${h.day}: ${h.open}–${h.close}`), ...special.map(s => `${s.label}: ${s.closed ? 'gesloten' : `${s.open}–${s.close}`}`)])}

## Bestellen en reserveren

${list([`[Online bestellen, bezorgen of afhalen](${site.orderUrl})`, `[Tafel reserveren via TheFork](${site.reserveUrl})`])}

## Bezorgen

${list([`Bezorgtijden: ${site.delivery.hours}`, `Postcodes: ${site.delivery.postcodes}`, `Online betalen: ${site.delivery.payment}`, `[Bezorgkosten en minimumbedrag per wijk](${site.url}/bezorgen-amstelveen/)`])}

## Meer

${list([`[Menukaart met prijzen](${site.url}${menuPath}) (ook als [Markdown](${site.url}${menuPath}index.md))`, `[Halal](${site.url}/halal-restaurant-amstelveen/): gerechten met varkensvlees hebben het label 'Niet halal'`, `[Catering](${site.url}/catering-italiaans-restaurant-amstelveen/)`, `[Veelgestelde vragen](${site.url}/veelgestelde-vragen/)`, `[Alle pagina's](${site.url}/llms.txt)`])}
`;
};

export const menuMd = () => `# Menukaart ${site.name}

Prijzen kunnen afwijken in de [online bestelwinkel](${site.orderUrl}).

${menu.map(s => `## ${s.name}\n\n${s.note ? s.note + '\n\n' : ''}${list(s.items.map(i => `${i.name}${i.notHalal ? ' (niet halal)' : ''}: ${priceOf(i)}${i.description ? `. ${i.description}` : ''}`))}`).join('\n\n')}
`;

/** Compacte gegevens die de WebMCP-tools pas ophalen als een agent ze aanroept. */
export const agentData = () => ({
  name: site.name, address: fullAddress, phone: site.phone, timezone: 'Europe/Amsterdam',
  hours: [{ day: 'Monday', closed: true }, ...site.hours.map(h => ({ day: h.schema, open: h.open, close: h.close }))],
  specialHours: site.specialHours, deliveryHours: site.delivery.hours, deliveryPostcodes: site.delivery.postcodes,
  orderUrl: site.orderUrl, reserveUrl: site.reserveUrl, menuUrl: site.url + menuPath,
  menu: menu.flatMap(s => s.items.map(i => ({ section: s.name, name: i.name, price: priceOf(i), description: i.description, notHalal: !!i.notHalal }))),
});
