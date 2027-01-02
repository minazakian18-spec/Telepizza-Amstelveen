// Maakt dist/mcp.php: een kleine MCP-server (Streamable HTTP, zonder sessies) die alleen gegevens uit agent-data.json teruggeeft.
import { server, instructions, tools, versions } from '../lib/mcp';
const php = String.raw`<?php
// Gemaakt door src/pages/mcp.php.ts. Alleen lezen: er wordt niets opgeslagen of verstuurd.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');
header('X-Content-Type-Options: nosniff');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Authorization, Mcp-Session-Id, Mcp-Protocol-Version');
const OPT = JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES;
function out($code, $v) { http_response_code($code); if ($v !== null) echo json_encode($v, OPT); exit; }
function fail($id, $code, $msg, $http = 200) { out($http, ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $msg]]); }
function lower($s) { return function_exists('mb_strtolower') ? mb_strtolower($s, 'UTF-8') : strtolower($s); }
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') out(204, null);
if ($method !== 'POST') { header('Allow: POST, OPTIONS'); fail(null, -32000, 'Method not allowed: send JSON-RPC with POST', 405); }
$raw = file_get_contents('php://input', false, null, 0, 20001);
if (strlen($raw) > 20000) fail(null, -32600, 'Request too large', 413);
$m = json_decode($raw);
if ($m === null) fail(null, -32700, 'Parse error', 400);
if (!is_object($m) || ($m->jsonrpc ?? '') !== '2.0') fail(null, -32600, 'Invalid request', 400);
$hasId = property_exists($m, 'id');
// Meldingen en antwoorden van de client hebben geen reactie nodig.
if (!$hasId || !isset($m->method)) { if (!$hasId && !isset($m->method)) fail(null, -32600, 'Invalid request', 400); out(202, null); }
$id = $m->id;
if (!is_string($id) && !is_int($id)) fail(null, -32600, 'Invalid request id', 400);
if (!is_string($m->method)) fail($id, -32600, 'Invalid request', 400);
$versions = json_decode(<<<'JSON'
@@VERSIONS@@
JSON);
$tools = json_decode(<<<'JSON'
@@TOOLS@@
JSON);
$info = json_decode(<<<'JSON'
@@INFO@@
JSON);
$hv = $_SERVER['HTTP_MCP_PROTOCOL_VERSION'] ?? null;
if ($hv !== null && $m->method !== 'initialize' && !in_array($hv, $versions, true)) fail($id, -32600, 'Unsupported protocol version', 400);
$p = (isset($m->params) && is_object($m->params)) ? $m->params : new stdClass;
switch ($m->method) {
  case 'initialize':
    $want = $p->protocolVersion ?? null;
    $res = ['protocolVersion' => in_array($want, $versions, true) ? $want : $versions[0], 'capabilities' => ['tools' => new stdClass], 'serverInfo' => $info->server, 'instructions' => $info->instructions];
    break;
  case 'ping': $res = new stdClass; break;
  case 'tools/list': $res = ['tools' => $tools]; break;
  case 'tools/call':
    $name = $p->name ?? null;
    if (!in_array($name, array_map(function ($t) { return $t->name; }, $tools), true)) fail($id, -32602, 'Unknown tool');
    $a = $p->arguments ?? new stdClass;
    $q = is_object($a) ? ($a->query ?? '') : null;
    if (!is_string($q) || strlen($q) > 400) fail($id, -32602, 'Invalid arguments');
    $d = json_decode((string) @file_get_contents(__DIR__ . '/agent-data.json'), true);
    if (!is_array($d)) fail($id, -32603, 'Data not available');
    if ($name === 'search_menu') {
      $q = lower(trim($q)); $v = [];
      foreach ($d['menu'] as $i) if ($q === '' || strpos(lower($i['name'] . ' ' . ($i['description'] ?? '') . ' ' . $i['section']), $q) !== false) $v[] = $i;
    } else {
      $keys = $name === 'get_opening_hours' ? ['timezone', 'hours', 'specialHours', 'deliveryHours'] : ['name', 'address', 'phone', 'orderUrl', 'reserveUrl', 'menuUrl', 'deliveryPostcodes'];
      $v = []; foreach ($keys as $k) $v[$k] = $d[$k] ?? null;
    }
    $res = ['content' => [['type' => 'text', 'text' => json_encode($v, OPT)]], 'isError' => false];
    break;
  default: fail($id, -32601, 'Method not found');
}
out(200, ['jsonrpc' => '2.0', 'id' => $id, 'result' => $res]);
`;
const j = (v: unknown) => JSON.stringify(v);
export const GET = () => new Response(php.replace('@@VERSIONS@@', () => j(versions)).replace('@@TOOLS@@', () => j(tools)).replace('@@INFO@@', () => j({ server, instructions })));
