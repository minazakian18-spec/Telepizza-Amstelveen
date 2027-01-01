// Gegevens voor het venster rechtsonder (reserveren en vragen). Alles komt uit site.ts en menu.ts, dus één bron.
import { site } from '../data/site';
import { menu } from '../data/menu';
export const GET = () => new Response(JSON.stringify({
  phone: site.phone, phoneText: site.phoneDisplay, email: site.email, order: site.orderUrl, maps: site.mapsUrl,
  address: 'Amsterdamseweg 452, 1181 BW Amstelveen', since: site.foundingYear, parking: site.parkingNote,
  hours: site.hours, special: site.specialHours, last: site.reservations.last, max: site.reservations.maxPersons, days: site.reservations.daysAhead,
  zones: site.delivery.zones, deliveryHours: site.delivery.hours, payment: site.delivery.payment,
  menu: menu.map(s => ({ s: s.name, i: s.items.map(i => ({ n: i.name, p: i.priceText ?? (i.price == null ? '' : '€ ' + i.price.toFixed(2).replace('.', ',')), d: i.description ?? '', h: i.notHalal ? 1 : 0 })) })),
}));
