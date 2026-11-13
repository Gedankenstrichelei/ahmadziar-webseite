<?php
declare(strict_types=1);
header('Content-Type: text/html; charset=UTF-8');
mb_internal_encoding('UTF-8');

const EMPFAENGER = 'info@ahmadziar.de';
const ABSENDER   = 'info@ahmadziar.de';

function esc(string $s): string {
    return htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

// Einzeilige Felder: Steuerzeichen und Zeilenumbrüche entfernen (Header-Injection)
function einzeilig(?string $s, int $max): string {
    $s = (string)$s;
    $s = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $s);
    $s = trim(preg_replace('/\s+/u', ' ', $s));
    return mb_substr($s, 0, $max);
}

// Mehrzeiliges Feld: Zeilenumbrüche erlaubt, übrige Steuerzeichen entfernen
function mehrzeilig(?string $s, int $max): string {
    $s = (string)$s;
    $s = str_replace(["\r\n", "\r"], "\n", $s);
    $s = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $s);
    return mb_substr(trim($s), 0, $max);
}

function seite(string $titel, string $ueberschrift, string $html, bool $ok): void {
    $farbe = $ok ? '#b9a7d6' : '#e8b4b8';
    ?>
<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title><?= esc($titel) ?> – KI im Alltag</title>
<link rel="icon" href="icons/favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="icons/icon-180.png" sizes="180x180">
<meta name="apple-mobile-web-app-title" content="KI verstehen">
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#5b3a29">
<style>
@font-face{font-family:Karla;src:url("fonts/karla.woff") format("woff");font-weight:100 900;font-style:normal;font-display:swap}
*{box-sizing:border-box}
body{margin:0;font-family:Karla,system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-size:19px;line-height:1.65;color:#3b2418;background:#f6efe6}
.wrap{max-width:720px;margin:0 auto;padding:0 20px}
header{background:#5b3a29;color:#f6efe6;padding:28px 0}
header p{margin:0;font-weight:700;font-size:1.1rem}
main{padding:44px 0}
.box{background:#fff;border-radius:16px;border-top:8px solid <?= $farbe ?>;padding:28px 22px}
h1{font-size:1.6rem;line-height:1.3;margin:0 0 16px;color:#5b3a29}
p{margin:0 0 14px}
a.btn{display:inline-block;margin-top:8px;background:#5b3a29;color:#f6efe6;text-decoration:none;font-weight:700;border-radius:12px;padding:14px 24px}
a{color:#5b3a29}
a:focus{outline:4px solid #b9a7d6;outline-offset:2px}
footer{padding:0 0 40px;font-size:.95rem}
footer a{margin-right:18px}
@media(min-width:640px){body{font-size:20px}h1{font-size:1.9rem}}
</style>
</head>
<body>
<header><div class="wrap"><p>KI im Alltag</p></div></header>
<main>
  <div class="wrap">
    <div class="box">
      <h1><?= esc($ueberschrift) ?></h1>
      <?= $html ?>
    </div>
  </div>
</main>
<footer>
  <div class="wrap">
    <a href="impressum.html">Impressum</a> <a href="datenschutz.html">Datenschutz</a>
  </div>
</footer>
</body>
</html>
    <?php
    exit;
}

// Nur POST
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Location: index.html#vormerken', true, 303);
    exit;
}

// Honeypot: Bots bekommen scheinbar Erfolg, es wird aber nichts gesendet
if (trim((string)($_POST['website'] ?? '')) !== '') {
    seite('Danke', 'Vielen Dank!', '<p>Deine Vormerkung ist eingegangen.</p><a class="btn" href="index.html">Zur Startseite</a>', true);
}

$name       = einzeilig($_POST['name'] ?? '', 100);
$email      = einzeilig($_POST['email'] ?? '', 150);
$telefon    = einzeilig($_POST['telefon'] ?? '', 40);
$nachricht  = mehrzeilig($_POST['nachricht'] ?? '', 2000);
$datenschutz = (($_POST['datenschutz'] ?? '') === 'ja');

$erlaubt = ['Vormittag', 'Nachmittag', 'Abend', 'Wochenende'];
$zeiten = [];
if (isset($_POST['zeit']) && is_array($_POST['zeit'])) {
    foreach ($_POST['zeit'] as $z) {
        if (is_string($z) && in_array($z, $erlaubt, true) && !in_array($z, $zeiten, true)) {
            $zeiten[] = $z;
        }
    }
}

$fehler = [];
if ($name === '') {
    $fehler[] = 'Bitte gib deinen Namen an.';
}
if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $fehler[] = 'Bitte gib eine gültige E-Mail-Adresse an.';
}
if (!$datenschutz) {
    $fehler[] = 'Bitte bestätige, dass du die Datenschutzerklärung gelesen hast.';
}

if ($fehler) {
    $liste = '<p>Leider hat etwas nicht gepasst:</p><ul>';
    foreach ($fehler as $f) {
        $liste .= '<li>' . esc($f) . '</li>';
    }
    $liste .= '</ul><a class="btn" href="javascript:history.back()">Zurück zum Formular</a>';
    seite('Fehler', 'Das hat leider nicht geklappt', $liste, false);
}

$zeitText = $zeiten ? implode(', ', $zeiten) : '(keine Angabe)';
$body  = "Neue Vormerkung für den Kurs \"KI im Alltag\"\n";
$body .= "==========================================\n\n";
$body .= "Name:           " . $name . "\n";
$body .= "E-Mail:         " . $email . "\n";
$body .= "Telefon:        " . ($telefon !== '' ? $telefon : '(keine Angabe)') . "\n";
$body .= "Bevorzugte Zeit: " . $zeitText . "\n";
$body .= "Datenschutz:    Einwilligung bestätigt\n";
$body .= "Eingegangen am: " . date('d.m.Y H:i') . " Uhr\n\n";
$body .= "Nachricht:\n" . ($nachricht !== '' ? $nachricht : '(keine Nachricht)') . "\n";

$headers  = "From: " . ABSENDER . "\r\n";
$headers .= "Reply-To: " . $email . "\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "Content-Transfer-Encoding: 8bit\r\n";

$betreff = 'Neue Kurs-Vormerkung: KI im Alltag';

$gesendet = @mail(EMPFAENGER, $betreff, $body, $headers, '-f' . ABSENDER);

if ($gesendet) {
    seite(
        'Danke',
        'Vielen Dank, ' . $name . '!',
        '<p>Deine Vormerkung ist eingegangen. Sie ist kostenlos und unverbindlich.</p>'
        . '<p>Sobald die Termine feststehen, melde ich mich bei dir.</p>'
        . '<a class="btn" href="index.html">Zur Startseite</a>',
        true
    );
}

seite(
    'Fehler',
    'Das hat leider nicht geklappt',
    '<p>Deine Nachricht konnte gerade nicht gesendet werden. Bitte versuche es später noch einmal oder schreibe direkt an <a href="mailto:info@ahmadziar.de">info@ahmadziar.de</a>.</p>'
    . '<a class="btn" href="index.html#vormerken">Zurück zum Formular</a>',
    false
);