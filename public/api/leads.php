<?php
/**
 * Lead form handler for Hostinger shared hosting (static export).
 * Receives JSON POST from the woningcheck form and sends an email notification.
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['error' => 'Ongeldige aanvraag.']);
    exit;
}

// Honeypot spam trap
if (!empty($data['website_hp'])) {
    echo json_encode(['success' => true, 'leadId' => 'spam_filtered']);
    exit;
}

// Required fields
$required = ['wozRange', 'energyLabel', 'postcode', 'street', 'houseNumber', 'phone', 'email', 'consent'];
$missing = [];
foreach ($required as $field) {
    if (empty($data[$field]) && $field !== 'consent') {
        $missing[$field] = ['Dit veld is verplicht.'];
    }
}
if (empty($data['consent'])) {
    $missing['consent'] = ['U dient akkoord te gaan met het privacybeleid.'];
}
if (!empty($missing)) {
    http_response_code(400);
    echo json_encode(['error' => 'Validatie mislukt.', 'fieldErrors' => $missing]);
    exit;
}

if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Validatie mislukt.', 'fieldErrors' => ['email' => ['Ongeldig e-mailadres.']]]);
    exit;
}

$leadId = 'lead_' . time() . '_' . bin2hex(random_bytes(3));
$targetEmail = getenv('LEAD_NOTIFICATION_EMAIL') ?: 'Adviseur@thuisverduurzaamd.nl';

$postcode = strtoupper(preg_replace('/\s+/', ' ', trim($data['postcode'])));
$addition = !empty($data['addition']) ? ' ' . trim($data['addition']) : '';
$address = trim($data['street']) . ' ' . trim($data['houseNumber']) . $addition . ', ' . $postcode;
$service = !empty($data['preferredService']) ? $data['preferredService'] : 'Algemeen advies';
$highWoz = ($data['wozRange'] === 'Meer dan €595.000') ? 'Ja' : 'Nee';

$subject = "Nieuwe Woningcheck Aanvraag: {$postcode} " . trim($data['houseNumber']);

$body = "Nieuwe woningcheck aanvraag via thuisverduurzaamd.nl\n";
$body .= "========================================\n\n";
$body .= "Lead ID: {$leadId}\n";
$body .= "Adres: {$address}\n";
$body .= "Telefoon: {$data['phone']}\n";
$body .= "E-mail: {$data['email']}\n";
$body .= "WOZ-waarde: {$data['wozRange']}\n";
$body .= "Hoge WOZ (>595k): {$highWoz}\n";
$body .= "Energielabel: {$data['energyLabel']}\n";
$body .= "Gekozen dienst: {$service}\n";
$body .= "Landingspagina: " . ($data['landingPage'] ?? '/') . "\n";
$body .= "Tijdstip: " . gmdate('c') . "\n\n";
$body .= "UTM Source: " . ($data['utmSource'] ?? '-') . "\n";
$body .= "UTM Medium: " . ($data['utmMedium'] ?? '-') . "\n";
$body .= "UTM Campaign: " . ($data['utmCampaign'] ?? '-') . "\n";

$headers = [
    'From: Thuis Verduurzaamd <noreply@thuisverduurzaamd.nl>',
    'Reply-To: ' . $data['email'],
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: PHP/' . phpversion(),
];

$sent = @mail($targetEmail, $subject, $body, implode("\r\n", $headers));

// Log lead to file as backup if mail fails
$logDir = __DIR__ . '/../leads-log';
if (!is_dir($logDir)) {
    @mkdir($logDir, 0755, true);
}
@file_put_contents(
    $logDir . '/leads-' . date('Y-m') . '.jsonl',
    json_encode(['id' => $leadId, 'email' => $data['email'], 'postcode' => $postcode, 'sent' => $sent, 'ts' => date('c')]) . "\n",
    FILE_APPEND | LOCK_EX
);

echo json_encode([
    'success' => true,
    'leadId' => $leadId,
    'message' => 'Aanvraag succesvol ontvangen.',
]);
