<?php
declare(strict_types=1);
// Executar diariamente via cron do cPanel. Este arquivo fica fora da raiz pública.
if (PHP_SAPI !== 'cli') exit(1);
$dir = __DIR__ . '/hunters-leads';
if (!is_dir($dir) || is_link($dir)) exit(0);
$lock = fopen($dir . '/.lock', 'c');
if (!$lock || !flock($lock, LOCK_EX)) exit(1);
$cutoff = time() - 90 * 86400;
foreach (glob($dir . '/*.json') ?: [] as $path) {
    if (is_link($path) || !is_file($path)) continue;
    $record = json_decode(file_get_contents($path) ?: '', true);
    $created = is_array($record) ? strtotime($record['created_at'] ?? '') : false;
    if ($created !== false && $created < $cutoff) unlink($path);
}
flock($lock, LOCK_UN);
fclose($lock);
