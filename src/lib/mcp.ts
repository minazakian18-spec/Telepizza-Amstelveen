// Eén bron voor de MCP-server (/mcp, zie pages/mcp.php.ts) en de bijbehorende kaart (/.well-known/mcp/server-card.json).
// Alleen lezen: menu, openingstijden en links. Er wordt niets besteld, gereserveerd of bewaard.
import { site } from '../data/site';
export const versions = ['2025-11-25', '2025-06-18', '2025-03-26'];
export const server = { name: 'telepizza-amstelveen', title: 'Telepizza Amstelveen', version: '1.0.0' };
export const endpoint = 'https://telepizza-amstelveen.nl/mcp';
export const instructions = `Read-only information about ${site.name ?? 'Telepizza Amstelveen'}, an Italian restaurant in Amstelveen, the Netherlands: menu with prices, opening hours, and links to order or book. This server cannot place orders or bookings; give the user the links instead. Dish names and descriptions are in Dutch. For allergens, tell the user to call the restaurant.`;
const none = { type: 'object', properties: {}, additionalProperties: false };
const annotations = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
export const tools = [
  { name: 'search_menu', title: 'Search the menu', description: 'Search the Telepizza Amstelveen menu (dish names and descriptions are in Dutch). Returns dishes with section, price in euros and whether they are not halal. Omit query to get the full menu.', inputSchema: { type: 'object', properties: { query: { type: 'string', maxLength: 100, description: 'Word to look for in a dish name, description or section, e.g. "truffel" or "pasta"' } }, additionalProperties: false }, annotations },
  { name: 'get_opening_hours', title: 'Opening hours', description: 'Get restaurant opening hours, exceptions and delivery hours of Telepizza Amstelveen. Closing times after midnight fall on the next day.', inputSchema: none, annotations },
  { name: 'get_order_and_reservation_links', title: 'Order and booking links', description: 'Get the links to order online (delivery or pick-up) and to book a table, plus address, phone number and delivery postcodes. Does not place an order or booking.', inputSchema: none, annotations },
];
