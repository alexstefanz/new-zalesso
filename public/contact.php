<?php
// Contact form handler for zalesso.ro (cPanel / Hostico hosting).
// Receives the form as application/x-www-form-urlencoded and emails it.

header('Content-Type: application/json; charset=utf-8');

const TO_EMAIL   = 'z.alexstefan@gmail.com';
const FROM_EMAIL = 'contact@zalesso.ro';

function respond(int $code, array $body): void {
    http_response_code($code);
    echo json_encode($body);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'Method not allowed']);
}

// Honeypot: real visitors never fill this hidden field.
if (!empty($_POST['bot-field'])) {
    respond(200, ['ok' => true]);
}

$name    = trim((string)($_POST['name'] ?? ''));
$email   = trim((string)($_POST['email'] ?? ''));
$message = trim((string)($_POST['message'] ?? ''));

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(422, ['ok' => false, 'error' => 'Please fill in all fields with a valid email.']);
}

if (mb_strlen($name) > 200 || mb_strlen($message) > 5000) {
    respond(422, ['ok' => false, 'error' => 'Message too long.']);
}

// Strip line breaks from header values to prevent header injection.
$cleanName  = str_replace(["\r", "\n"], ' ', $name);
$cleanEmail = str_replace(["\r", "\n"], '', $email);

$subject = '=?UTF-8?B?' . base64_encode("Mesaj nou de pe zalesso.ro de la $cleanName") . '?=';

$body  = "Nume: $cleanName\n";
$body .= "Email: $cleanEmail\n";
$body .= "IP: " . ($_SERVER['REMOTE_ADDR'] ?? '-') . "\n\n";
$body .= $message . "\n";

// PHP mail() is disabled on this hosting, so the message goes to the
// server's own mail server (Exim on localhost:25), which relays it.
$host    = 'zalesso.ro';
$date    = date('r');
$msgId   = '<' . bin2hex(random_bytes(12)) . '@' . $host . '>';
$encName = '=?UTF-8?B?' . base64_encode($cleanName) . '?=';

$data  = "Date: $date\r\n";
$data .= "Message-ID: $msgId\r\n";
$data .= "From: ZALESSO <" . FROM_EMAIL . ">\r\n";
$data .= "To: <" . TO_EMAIL . ">\r\n";
$data .= "Reply-To: $encName <$cleanEmail>\r\n";
$data .= "Subject: $subject\r\n";
$data .= "MIME-Version: 1.0\r\n";
$data .= "Content-Type: text/plain; charset=UTF-8\r\n";
$data .= "Content-Transfer-Encoding: base64\r\n\r\n";
$data .= chunk_split(base64_encode($body), 76, "\r\n");

function smtp_send(string $from, string $to, string $data, string $host): bool {
    $fp = @fsockopen('127.0.0.1', 25, $errno, $errstr, 10);
    if (!$fp) return false;
    stream_set_timeout($fp, 15);
    $read = function () use ($fp): string {
        $out = '';
        while (($line = fgets($fp, 515)) !== false) {
            $out .= $line;
            if (isset($line[3]) && $line[3] === ' ') break;
        }
        return $out;
    };
    $ok = function (string $resp, array $codes): bool {
        return in_array((int)substr($resp, 0, 3), $codes, true);
    };
    $cmd = function (string $c) use ($fp, $read): string {
        fwrite($fp, $c . "\r\n");
        return $read();
    };
    $success = $ok($read(), [220])
        && $ok($cmd("EHLO $host"), [250])
        && $ok($cmd("MAIL FROM:<$from>"), [250])
        && $ok($cmd("RCPT TO:<$to>"), [250, 251])
        && $ok($cmd('DATA'), [354])
        && $ok($cmd($data . "\r\n."), [250]);
    $cmd('QUIT');
    fclose($fp);
    return $success;
}

$sent = smtp_send(FROM_EMAIL, TO_EMAIL, $data, $host);

if (!$sent) {
    respond(500, ['ok' => false, 'error' => 'Could not send the message.']);
}

respond(200, ['ok' => true]);
