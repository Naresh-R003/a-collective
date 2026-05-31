<?php
declare(strict_types=1);

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  exit('Method Not Allowed');
}

$to = 'nithinnaresh622@gmail.com';
$name = trim((string)($_POST['name'] ?? ''));
$email = trim((string)($_POST['email'] ?? ''));
$role = trim((string)($_POST['role'] ?? ''));
$message = trim((string)($_POST['message'] ?? ''));

if ($name === '' || $email === '' || $role === '' || $message === '') {
  http_response_code(400);
  exit('Please fill out all required fields.');
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
  http_response_code(400);
  exit('Please enter a valid email address.');
}

$subject = 'New contact form lead from A-Collective';
$body = "New lead received from the website.\n\n";
$body .= "Name: {$name}\n";
$body .= "Email: {$email}\n";
$body .= "I Am a: {$role}\n\n";
$body .= "Message:\n{$message}\n";

$from = 'noreply@' . ($_SERVER['SERVER_NAME'] ?? 'localhost');
$headers = [];
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-type: text/plain; charset=UTF-8';
$headers[] = 'From: A-Collective <' . $from . '>';
$headers[] = 'Reply-To: ' . $name . ' <' . $email . '>';

$sent = mail($to, $subject, $body, implode("\r\n", $headers));

if ($sent) {
  echo 'Thanks, your message has been sent successfully.';
  exit;
}

http_response_code(500);
echo 'Sorry, the message could not be sent right now.';
