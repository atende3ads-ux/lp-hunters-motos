<?php
declare(strict_types=1);
ini_set('display_errors', '0');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, string $message, bool $ok = false): void {
    http_response_code($status);
    if (strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'message' => $message], JSON_UNESCAPED_UNICODE);
    } else {
        header('Content-Type: text/html; charset=utf-8');
        echo '<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Hunters Motos</title><main><p>' . htmlspecialchars($message, ENT_QUOTES, 'UTF-8') . '</p><a href="/scooters-eletricas/#agendar">Voltar para a página</a></main></html>';
    }
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, 'Método não permitido.');
}
if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 4096) respond(413, 'Pedido muito grande.');
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && $origin !== 'https://produto.huntersmotos.com.br') respond(403, 'Origem não permitida.');
if (!empty($_POST['website'])) respond(200, 'Pedido recebido.', true);

$name = $_POST['nome'] ?? '';
$phone = $_POST['whatsapp'] ?? '';
$model = $_POST['modelo'] ?? '';
$requestId = $_POST['request_id'] ?? '';
if (!is_string($name) || !is_string($phone) || !is_string($model) || !is_string($requestId)) respond(422, 'Confira os campos do formulário.');
$name = trim(preg_replace('/[\x00-\x1F\x7F]/u', ' ', $name) ?? '');
$digits = preg_replace('/\D/', '', $phone) ?? '';
if (strlen($name) < 2 || strlen($name) > 160 || !preg_match('/^\d{10,13}$/', $digits) || !in_array($model, ['X13', 'FYRON', 'TANK'], true)) {
    respond(422, 'Confira nome, WhatsApp e modelo.');
}
if (!preg_match('/^[a-f0-9-]{36}$/i', $requestId)) $requestId = bin2hex(random_bytes(16));

// A pasta fica fora da raiz pública do subdomínio.
$dir = dirname(__DIR__, 2) . '/hunters-leads';
if (is_link($dir) || (!is_dir($dir) && !mkdir($dir, 0700, true))) respond(503, 'Não foi possível registrar o pedido. Tente novamente.');
chmod($dir, 0700);
$lock = fopen($dir . '/.lock', 'c');
if (!$lock || !flock($lock, LOCK_EX)) respond(503, 'Não foi possível registrar o pedido. Tente novamente.');
chmod($dir . '/.lock', 0600);
$path = $dir . '/' . hash('sha256', $requestId) . '.json';
$previous = is_file($path) ? json_decode(file_get_contents($path) ?: '', true) : null;
if (is_array($previous) && ($previous['status'] ?? '') === 'accepted_by_server') {
    flock($lock, LOCK_UN);
    fclose($lock);
    respond(200, 'Pedido recebido. A equipe entrará em contato pelo WhatsApp informado.', true);
}
$record = is_array($previous) ? $previous : [
    'id' => $requestId,
    'created_at' => gmdate('c'),
    'name' => $name,
    'phone' => $digits,
    'model' => $model,
    'status' => 'pending'
];
function saveRecord(string $path, array $record): bool {
    $tmp = tempnam(dirname($path), '.lead-');
    if ($tmp === false) return false;
    chmod($tmp, 0600);
    $json = json_encode($record, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    $ok = $json !== false && file_put_contents($tmp, $json, LOCK_EX) !== false && rename($tmp, $path);
    if (!$ok && is_file($tmp)) unlink($tmp);
    return $ok;
}
if (!saveRecord($path, $record)) {
    flock($lock, LOCK_UN);
    fclose($lock);
    respond(503, 'Não foi possível registrar o pedido. Tente novamente.');
}

$recipient = 'huntersmotos.esp@gmail.com';
$subject = '=?UTF-8?B?' . base64_encode('Novo pedido de test drive | Hunters Motos') . '?=';
$body = "Novo pedido de test drive\n\nNome: {$record['name']}\nWhatsApp: {$record['phone']}\nModelo: {$record['model']}\nID: {$record['id']}\nData UTC: {$record['created_at']}\n";
$headers = "From: Hunters Motos <no-reply@produto.huntersmotos.com.br>\r\nContent-Type: text/plain; charset=UTF-8\r\n";
$sender = 'no-reply@produto.huntersmotos.com.br';
// Alinha o remetente do envelope (Return-Path) ao domínio do cabeçalho From.
// O SPF desse subdomínio precisa autorizar o gateway de saída da hospedagem.
$sent = function_exists('mail') && @mail($recipient, $subject, $body, $headers, '-f' . $sender);
$record['status'] = $sent ? 'accepted_by_server' : 'send_failed';
$record['updated_at'] = gmdate('c');
$stored = saveRecord($path, $record);
flock($lock, LOCK_UN);
fclose($lock);
if (!$stored || !$sent) respond(502, 'Não foi possível enviar agora. Tente novamente ou fale pelo WhatsApp.');
respond(200, 'Pedido recebido. A equipe entrará em contato pelo WhatsApp informado.', true);
