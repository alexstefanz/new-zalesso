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

$headers  = "From: ZALESSO <" . FROM_EMAIL . ">\r\n";
$headers .= "Reply-To: $cleanName <$cleanEmail>\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

$sent = mail(TO_EMAIL, $subject, $body, $headers, '-f' . FROM_EMAIL);

if (!$sent) {
    respond(500, ['ok' => false, 'error' => 'Could not send the message.']);
}

respond(200, ['ok' => true]);
