<?php
/*
 * Заявки с сайта → Полине в Telegram.
 *
 * Токен бота и chat_id в проекте НЕ хранятся. На сервере положите файл
 * polina_form.php на уровень ВЫШЕ папки сайта (чтобы его нельзя было открыть по ссылке):
 *
 *   <?php return ['token' => '123456:ABC…', 'chat_id' => '123456789'];
 *
 * Можно и через переменные окружения TG_TOKEN и TG_CHAT_ID.
 */
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); exit('{"ok":false}'); }

$cfgFile = dirname(__DIR__) . '/polina_form.php';
$cfg = is_file($cfgFile) ? include $cfgFile : [];
$token = $cfg['token'] ?? getenv('TG_TOKEN');
$chat  = $cfg['chat_id'] ?? getenv('TG_CHAT_ID');
if (!$token || !$chat) { http_response_code(500); exit('{"ok":false,"error":"config"}'); }

/* не чаще одной заявки в 20 секунд с одного адреса */
$ip = $_SERVER['REMOTE_ADDR'] ?? '';
$lock = sys_get_temp_dir() . '/polina_form_' . md5($ip);
if (is_file($lock) && time() - filemtime($lock) < 20) { http_response_code(429); exit('{"ok":false}'); }
touch($lock);

$in = json_decode(file_get_contents('php://input'), true) ?: [];
$clean = fn($v, $n = 300) => mb_substr(trim(strip_tags((string)($v ?? ''))), 0, $n);

$phone = preg_replace('/[^\d+()\- ]/', '', $clean($in['phone'] ?? '', 30));
if (strlen(preg_replace('/\D/', '', $phone)) !== 11) { http_response_code(422); exit('{"ok":false,"error":"phone"}'); }

$via   = $clean($in['via'] ?? '', 20);
$topic = $clean($in['topic'] ?? '', 600);
$where = $clean($in['where'] ?? '', 120);
$msg   = $clean($in['msg'] ?? '', 1000);
$ads   = !empty($in['ads']) ? 'да' : 'нет';

$text = "Новая заявка с сайта\n\n"
      . "Телефон: $phone\n"
      . "Связаться: $via\n"
      . ($topic !== '' ? "Тема: $topic\n" : '')
      . ($msg !== '' ? "Сообщение: $msg\n" : '')
      . "Откуда: $where\n"
      . "Согласие на обработку ПДн: да\n"
      . "Согласие на рассылки: $ads\n"
      . date('d.m.Y H:i');

$ch = curl_init("https://api.telegram.org/bot$token/sendMessage");
curl_setopt_array($ch, [
  CURLOPT_POST => true,
  CURLOPT_POSTFIELDS => ['chat_id' => $chat, 'text' => $text],
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_TIMEOUT => 10,
]);
$res = curl_exec($ch);
$code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($code !== 200) { http_response_code(502); exit('{"ok":false}'); }
echo '{"ok":true}';
