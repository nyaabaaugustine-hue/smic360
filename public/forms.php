<?php
/**
 * SMIC360 form handler.
 * Receives every website form, routes the notification to the right owner,
 * and sends a confirmation email to the visitor.
 *
 * Hosting: Apache + PHP (same host as chat-api.php).
 * Optional test transport: set SMIC_MAIL_TRANSPORT=log and SMIC_MAIL_LOG=/path/file.log
 * to write emails to a file instead of calling mail().
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'POST only']);
    exit;
}

$raw = file_get_contents('php://input');
$data = $_POST;
if (empty($data)) {
    $json = json_decode($raw, true);
    if (is_array($json)) {
        $data = $json;
    }
}

$field = function (string $key) use ($data): string {
    return trim((string)($data[$key] ?? ''));
};

// Simple rate limit: max 10 posts per 10 minutes for one IP address.
$ip = (string)($_SERVER['REMOTE_ADDR'] ?? 'unknown');
$rateFile = sys_get_temp_dir() . '/smic_rate_' . sha1($ip) . '.json';
$now = time();
$window = 600;
$maxPosts = 10;
$hits = [];
if (is_file($rateFile)) {
    $saved = json_decode((string)@file_get_contents($rateFile), true);
    if (is_array($saved)) {
        foreach ($saved as $t) {
            if (is_int($t) && ($now - $t) < $window) $hits[] = $t;
        }
    }
}
if (count($hits) >= $maxPosts) {
    http_response_code(429);
    echo json_encode(['ok' => false, 'error' => 'Too many requests. Please wait a few minutes and try again.']);
    exit;
}
$hits[] = $now;
@file_put_contents($rateFile, json_encode($hits), LOCK_EX);

// Honeypot: bots that fill this field get a silent success.
if ($field('_gotcha') !== '') {
    echo json_encode(['ok' => true]);
    exit;
}

// Form key from the hidden _form field, or fall back to the old _subject values.
$form = $field('_form');
if ($form === '') {
    $subject = $field('_subject');
    if (stripos($subject, 'Newsletter') !== false) $form = 'newsletter_footer';
    elseif (stripos($subject, 'Booking') !== false) $form = 'booking';
    elseif (stripos($subject, 'Contact') !== false) $form = 'contact';
    elseif (stripos($subject, 'Portal') !== false) $form = 'business';
    elseif (stripos($subject, 'WhatsApp') !== false) $form = 'whatsapp_lead';
    else $form = 'contact';
}

// Owner routing. Change these addresses here if a division gets its own inbox.
$info = 'info@smic360.com';
$ceo  = 'christie@smic360.com';

$routes = [
    'contact'           => ['to' => $info,  'cc' => $ceo,  'label' => 'Contact enquiry'],
    'booking'           => ['to' => $ceo,   'cc' => $info, 'label' => 'Consultation request'],
    'homestay'          => ['to' => $ceo,   'cc' => $info, 'label' => 'Christie\'s Homestay request'],
    'newsletter_footer' => ['to' => $info,  'cc' => '',    'label' => 'Newsletter signup (footer)'],
    'newsletter_blog'   => ['to' => $info,  'cc' => '',    'label' => 'Newsletter signup (blog)'],
    'business_register' => ['to' => $info,  'cc' => $ceo,  'label' => 'Business portal registration'],
    'business_forgot'   => ['to' => $info,  'cc' => '',    'label' => 'Business portal password reset'],
    'whatsapp_lead'     => ['to' => $ceo,   'cc' => $info, 'label' => 'WhatsApp lead'],
    'notify'            => ['to' => $info,  'cc' => '',    'label' => 'Coming soon notify list'],
    'consultation'      => ['to' => $ceo,   'cc' => $info, 'label' => 'Consultation enquiry'],
];

if (!isset($routes[$form])) {
    $form = 'contact';
}

// Booking requests about Real Estate go to the CEO (Phoenix Enclave owner).
$service = $field('service');
if ($form === 'booking' && stripos($service, 'Real Estate') !== false) {
    $routes[$form]['to'] = $ceo;
    $routes[$form]['cc'] = $info;
}

$route = $routes[$form];

$email = $field('email');
$name  = $field('name') !== '' ? $field('name') : trim($field('firstName') . ' ' . $field('lastName'));
$phone = $field('phone');

// Auto-reply needs a valid visitor email. WhatsApp leads only have a phone.
$needsEmail = $form !== 'whatsapp_lead';
if ($needsEmail && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please enter a valid email address.']);
    exit;
}

$fromDomain = 'smic360.com';
$noReply    = 'no-reply@' . $fromDomain;
$fromHeader = 'SMIC360 Website <' . $noReply . '>';

$clean = function (string $value): string {
    return str_replace(["\r", "\n"], ' ', $value);
};

// Build notification body from all submitted fields.
$lines = [];
foreach ($data as $key => $value) {
    if (in_array($key, ['_gotcha', '_form'], true)) continue;
    if (is_array($value)) $value = implode(', ', $value);
    $cleanKey = ucwords(str_replace('_', ' ', (string)$key));
    $lines[] = $cleanKey . ': ' . trim((string)$value);
}
$lines[] = '';
$lines[] = '---';
$lines[] = 'Sent from the SMIC360 website on ' . date('Y-m-d H:i:s') . ' (server time).';
$notifyBody = implode("\n", $lines);

$notifySubject = '[SMIC360] ' . $route['label'];
if ($service !== '') $notifySubject .= ' — ' . $clean($service);
if ($name !== '') $notifySubject .= ' — ' . $clean($name);

$notifyHeaders = [
    'From: ' . $fromHeader,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
];
if ($email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $notifyHeaders[] = 'Reply-To: ' . $clean($name !== '' ? $name . ' <' . $email . '>' : $email);
}
if ($route['cc'] !== '') {
    $notifyHeaders[] = 'Cc: ' . $route['cc'];
}

// Confirmation email text for the visitor.
$shortName = $name !== '' ? $name : 'there';
$signature = "\n\nKind regards,\nSMIC360 Limited\n024 478 3099 | info@smic360.com\n1st Floor, Verostina House, Opp. DSTV Office, Community 18, Off Spintex Road, Accra";

switch ($form) {
    case 'booking':
        $date = $field('requested_date') !== '' ? $field('requested_date') : $field('preferred_date');
        $time = $field('requested_time') !== '' ? $field('requested_time') : $field('preferred_time');
        $slot = trim($date . ($time !== '' ? ' at ' . $time : ''));
        $confirmSubject = 'We received your consultation request — SMIC360';
        $confirmBody = "Hello " . $shortName . ",\n\n"
            . "Thank you for your consultation request" . ($service !== '' ? " for " . $service : '') . ".\n"
            . ($slot !== '' ? "Requested slot: " . $slot . "\n" : '')
            . "\nThis is a request, not a confirmed booking. Our team will check availability and reply to this email within 2 business hours."
            . $signature;
        break;
    case 'homestay':
        $confirmSubject = 'We received your Christie\'s Homestay request — SMIC360';
        $confirmBody = "Hello " . $shortName . ",\n\n"
            . "Thank you for your Christie's Homestay request.\n"
            . ($field('checkin') !== '' ? "Check-in: " . $field('checkin') . "\n" : '')
            . ($field('checkout') !== '' ? "Check-out: " . $field('checkout') . "\n" : '')
            . "\nOur team will check availability and reply within 2 business hours."
            . $signature;
        break;
    case 'newsletter_footer':
    case 'newsletter_blog':
    case 'notify':
        $confirmSubject = 'You are on the SMIC360 list';
        $confirmBody = "Hello,\n\n"
            . "Thank you for subscribing to SMIC360 updates. You will receive our next insight email.\n"
            . "You can unsubscribe at any time by replying to this email."
            . $signature;
        break;
    case 'business_register':
        $confirmSubject = 'We received your SMIC360 business portal request';
        $confirmBody = "Hello " . $shortName . ",\n\n"
            . "Thank you for requesting access to the SMIC360 business portal. Our team will review your request and reply within 2 business hours."
            . $signature;
        break;
    case 'business_forgot':
        $confirmSubject = 'We received your SMIC360 password reset request';
        $confirmBody = "Hello,\n\n"
            . "Thank you for your password reset request. Our team will contact you within 2 business hours."
            . $signature;
        break;
    case 'whatsapp_lead':
        // No email from this form; the visitor continues in WhatsApp.
        $confirmSubject = '';
        $confirmBody = '';
        break;
    default:
        $confirmSubject = 'We received your message — SMIC360';
        $confirmBody = "Hello " . $shortName . ",\n\n"
            . "Thank you for contacting SMIC360. We received your message and our team will reply within 2 business hours."
            . $signature;
}

/**
 * Send one email. Uses mail() in production.
 * For local tests, set SMIC_MAIL_TRANSPORT=log and SMIC_MAIL_LOG to a file path.
 */
function smic_send(string $to, string $subject, string $body, array $headers, string $envelope): bool
{
    $transport = getenv('SMIC_MAIL_TRANSPORT') ?: 'mail';
    if ($transport === 'log') {
        $logFile = getenv('SMIC_MAIL_LOG') ?: sys_get_temp_dir() . '/smic_mail.log';
        $entry = [
            'time'    => date('c'),
            'to'      => $to,
            'subject' => $subject,
            'headers' => $headers,
            'body'    => $body,
        ];
        $written = @file_put_contents(
            $logFile,
            json_encode($entry, JSON_UNESCAPED_UNICODE) . "\n",
            FILE_APPEND | LOCK_EX
        );
        return $written !== false;
    }
    $headerText = implode("\r\n", $headers);
    return @mail($to, $subject, $body, $headerText, '-f' . $envelope);
}

$to = $route['to'];
$notifySent = smic_send($to, $notifySubject, $notifyBody, $notifyHeaders, $noReply);

if (!$notifySent) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Could not send your request. Please call 024 478 3099.']);
    exit;
}

$confirmSent = false;
if ($confirmSubject !== '' && filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $confirmHeaders = [
        'From: SMIC360 <info@' . $fromDomain . '>',
        'Reply-To: ' . $to,
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
    ];
    $confirmSent = smic_send($email, $confirmSubject, $confirmBody, $confirmHeaders, 'info@' . $fromDomain);
}

echo json_encode([
    'ok' => true,
    'form' => $form,
    'confirmation_sent' => $confirmSent,
]);
