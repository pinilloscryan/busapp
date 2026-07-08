<?php
declare(strict_types=1);

$allowedOrigins = [
    'https://damassev.busapp.mimoriregalos.es',
    'https://busapp.mimoriregalos.es',
    'http://localhost:8080',
    'http://127.0.0.1:8080',
];

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $allowedOrigins, true)) {
    header("Access-Control-Allow-Origin: $origin");
    header('Vary: Origin');
}

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, X-Demo-Key');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$dataFile = __DIR__ . '/data.json';
$demoKey = 'BusappDemo2026';

function read_demo_data(string $dataFile): array
{
    if (!file_exists($dataFile)) {
        return ['updatedAt' => date(DATE_ATOM), 'assignments' => [], 'communications' => [], 'plans' => []];
    }

    $contents = file_get_contents($dataFile);
    $data = json_decode($contents ?: '{}', true);
    return is_array($data) ? $data : ['updatedAt' => date(DATE_ATOM), 'assignments' => [], 'communications' => [], 'plans' => []];
}

function send_json(mixed $payload, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

$resource = $_GET['resource'] ?? 'all';
$data = read_demo_data($dataFile);

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if ($resource === 'all') {
        send_json($data);
    }

    if (array_key_exists($resource, $data)) {
        send_json(['updatedAt' => $data['updatedAt'] ?? null, $resource => $data[$resource]]);
    }

    send_json(['error' => 'Recurso demo no encontrado'], 404);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    send_json(['error' => 'Metodo no permitido'], 405);
}

if (($_SERVER['HTTP_X_DEMO_KEY'] ?? '') !== $demoKey) {
    send_json(['error' => 'Clave demo no valida'], 401);
}

$payload = json_decode(file_get_contents('php://input') ?: '{}', true);
if (!is_array($payload) || !isset($payload['resource'], $payload['items']) || !is_array($payload['items'])) {
    send_json(['error' => 'Formato esperado: {"resource":"communications","items":[]}'], 400);
}

if (!in_array($payload['resource'], ['assignments', 'communications', 'plans'], true)) {
    send_json(['error' => 'Recurso demo no editable'], 400);
}

$data[$payload['resource']] = $payload['items'];
$data['updatedAt'] = date(DATE_ATOM);

$encoded = json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
if ($encoded === false || file_put_contents($dataFile, $encoded, LOCK_EX) === false) {
    send_json(['error' => 'No se pudo guardar data.json'], 500);
}

send_json(['ok' => true, 'updatedAt' => $data['updatedAt'], 'resource' => $payload['resource']]);
