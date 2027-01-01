// Maakt dist/reserveren.php: ontvangt een reserveringsaanvraag en mailt die naar het restaurant.
// Openingstijden komen uit site.ts, zodat de controle op de server altijd gelijk is aan het formulier.
import { site } from '../data/site';
const php = (v: unknown) => `json_decode('${JSON.stringify(v).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}', true)`;
const hours = Object.fromEntries(site.hours.map(h => [h.schema, h.open]));
const special = Object.fromEntries(site.specialHours.map(s => [s.date, s.closed ? '' : s.open]));
const code = String.raw`<?php
declare(strict_types=1);
date_default_timezone_set('Europe/Amsterdam');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');
function stop(int $code, string $err): void { http_response_code($code); echo json_encode(['ok' => $code === 200, 'error' => $err]); exit; }
$HOURS = @@HOURS@@;
$SPECIAL = @@SPECIAL@@;
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') stop(405, 'method');
$origin = parse_url($_SERVER['HTTP_ORIGIN'] ?? '', PHP_URL_HOST);
$host = explode(':', $_SERVER['HTTP_HOST'] ?? '')[0];
if (!$origin || $origin !== $host) stop(403, 'origin');
$raw = file_get_contents('php://input', false, null, 0, 8192);
$in = json_decode((string)$raw, true);
if (!is_array($in)) stop(400, 'json');
$line = function (string $k, int $max) use ($in): string { $v = $in[$k] ?? ''; $v = is_scalar($v) ? (string)$v : ''; return mb_substr(trim((string)preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $v)), 0, $max); };
if ($line('website', 50) !== '') stop(200, ''); // verborgen veld: alleen robots vullen dit in
$date = $line('date', 10); $time = $line('time', 5); $persons = (int)$line('persons', 3);
$name = $line('name', 80); $phone = $line('phone', 30); $email = $line('email', 120); $note = $line('note', 500); $lang = $line('lang', 2);
$d = DateTimeImmutable::createFromFormat('!Y-m-d', $date);
if (!$d || $d->format('Y-m-d') !== $date) stop(422, 'date');
$today = new DateTimeImmutable('today');
if ($d < $today || $d > $today->modify('+@@DAYS@@ days')) stop(422, 'date');
$open = array_key_exists($date, $SPECIAL) ? $SPECIAL[$date] : ($HOURS[$d->format('l')] ?? '');
if (!$open) stop(422, 'closed');
if (!preg_match('/^([01]\d|2[0-3]):(00|30)$/', $time) || $time < $open || $time > '@@LAST@@') stop(422, 'time');
if (new DateTimeImmutable($date . ' ' . $time) < new DateTimeImmutable()) stop(422, 'time');
if ($persons < 1 || $persons > @@MAX@@) stop(422, 'persons');
if (mb_strlen($name) < 2) stop(422, 'name');
if (!preg_match('/^[0-9+() .\-]{8,30}$/', $phone)) stop(422, 'phone');
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) stop(422, 'email');
// Rem op misbruik: hoogstens 5 aanvragen per uur vanaf hetzelfde adres (alleen een onleesbare code wordt kort bewaard).
$file = sys_get_temp_dir() . '/tp-res-' . hash('sha256', __FILE__ . date('Y-m-d') . ($_SERVER['REMOTE_ADDR'] ?? ''));
$hits = array_filter(array_map('intval', is_file($file) ? (array)file($file) : []), fn($t) => $t > time() - 3600);
if (count($hits) >= 5) stop(429, 'limit');
$dagen = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
$dag = $dagen[(int)$d->format('w')] . ' ' . $d->format('d-m-Y');
$subject = "Reserveringsaanvraag: $persons pers., $dag om $time";
$body = "Nieuwe reserveringsaanvraag via de website\n\nDatum: $dag\nTijd: $time\nPersonen: $persons\nNaam: $name\nTelefoon: $phone\nE-mail: $email\nOpmerking: " . ($note === '' ? '-' : $note) . "\nTaal van de gast: $lang\n\nDe gast wacht op jullie bevestiging. Beantwoord deze e-mail of bel de gast.\n";
$headers = ['From' => 'Telepizza website <reserveren@telepizza-amstelveen.nl>', 'Reply-To' => $email, 'Content-Type' => 'text/plain; charset=UTF-8', 'Content-Transfer-Encoding' => '8bit'];
if (!@mail('@@TO@@', '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers)) stop(502, 'mail');
$hits[] = time(); @file_put_contents($file, implode("\n", $hits), LOCK_EX);
echo json_encode(['ok' => true]);
`;
export const GET = () => new Response(code
  .replace('@@HOURS@@', () => php(hours)).replace('@@SPECIAL@@', () => php(special))
  .replace('@@DAYS@@', String(site.reservations.daysAhead)).replace('@@LAST@@', site.reservations.last)
  .replace('@@MAX@@', String(site.reservations.maxPersons)).replace('@@TO@@', site.email!));
