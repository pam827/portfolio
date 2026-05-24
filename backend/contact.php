<?php
// backend/contact.php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); exit; }

$body = json_decode(file_get_contents('php://input'), true);

$name    = htmlspecialchars(trim($body['name']    ?? ''));
$email   = filter_var(trim($body['email']   ?? ''), FILTER_VALIDATE_EMAIL);
$subject = htmlspecialchars(trim($body['subject']  ?? ''));
$message = htmlspecialchars(trim($body['message']  ?? ''));

if (!$name || !$email || !$message) {
    http_response_code(422);
    echo json_encode(['error' => 'All fields are required']);
    exit;
}

// Send email — update the TO address
$to      = 'okunpamilerin@gmail.com';
$headers = "From: {$name} <{$email}>\r\nReply-To: {$email}\r\nContent-Type: text/plain; charset=UTF-8";
$body    = "Name: {$name}\nEmail: {$email}\n\n{$message}";

$sent = mail($to, "[Portfolio] {$subject}", $body, $headers);

if ($sent) {
    echo json_encode(['message' => 'Email sent successfully']);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to send email']);
}
