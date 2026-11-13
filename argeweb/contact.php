<?php
// Sends the contact form on www.landgoedremmerstein.nl to the estate's inbox.
// Lives in httpdocs on the client's Argeweb hosting, next to .htaccess.
// Mail service there is "Disabled for incoming mail", so mail() relays to Outlook instead of local mailboxes.

const TO = 'info@landgoedremmerstein.nl';
const FROM = 'website@landgoedremmerstein.nl';
const ORIGINS = ['https://www.landgoedremmerstein.nl', 'https://landgoedremmerstein.pages.dev'];
const REASONS = ['Meeting & Evenementen', 'Huwelijk', 'Film & Fotografie', 'Vrijwilligerswerk', 'Anders'];

header('Content-Type: application/json');

function reply(int $status): never {
  http_response_code($status);
  exit(json_encode(['ok' => $status === 200]));
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (!in_array($origin, ORIGINS, true)) reply(403);
header("Access-Control-Allow-Origin: $origin");
header('Vary: Origin');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(405);

function field(string $key, int $max): string {
  return mb_substr(trim((string) ($_POST[$key] ?? '')), 0, $max);
}

// Bots fill in the hidden field. They get the normal answer and nothing is sent.
if (field('website', 1) !== '') reply(200);

$name = preg_replace('/\s+/', ' ', field('name', 200));
$email = field('email', 254);
$reason = field('reason', 100);
$message = field('message', 10000);
if ($name === '' || $message === '' || !in_array($reason, REASONS, true) || !filter_var($email, FILTER_VALIDATE_EMAIL)) reply(400);

$utf8 = fn (string $text) => '=?UTF-8?B?' . base64_encode($text) . '?=';
$sent = mail(
  TO,
  $utf8("$reason: bericht van $name"),
  "Naam: $name\nE-mail: $email\nReden: $reason\n\n$message\n",
  [
    'From' => $utf8('Website Landgoed Remmerstein') . ' <' . FROM . '>',
    'Reply-To' => $email,
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => '8bit',
  ],
  '-f' . FROM,
);
reply($sent ? 200 : 500);
