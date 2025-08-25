<?php
/**
 * Contact Form Email Handler for steven-gonzalez.com
 * Handles form submissions from the Next.js contact page
 */

// Enable error reporting for debugging (disable in production)
error_reporting(E_ALL);
ini_set('display_errors', 0);
ini_set('log_errors', 1);

// Set JSON response header
header('Content-Type: application/json');

// CORS headers - Update with your actual domain in production
$allowed_origins = [
    'http://localhost:3000',
    'https://steven-gonzalez.com',
    'https://www.steven-gonzalez.com'
];

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $allowed_origins)) {
    header("Access-Control-Allow-Origin: $origin");
}
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Only accept POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit();
}

// Configuration
$config = [
    'to_email' => 'steven@steven-gonzalez.com', // Your email address
    'from_email' => 'noreply@steven-gonzalez.com', // From address (use your domain)
    'from_name' => 'Steven Gonzalez Portfolio',
    'subject_prefix' => '[Portfolio Contact] ',
    'rate_limit_minutes' => 5, // Time between submissions from same IP
    'max_message_length' => 5000
];

// Rate limiting using session
session_start();
$client_ip = $_SERVER['REMOTE_ADDR'];
$rate_limit_key = 'last_submission_' . md5($client_ip);

if (isset($_SESSION[$rate_limit_key])) {
    $last_submission = $_SESSION[$rate_limit_key];
    $time_diff = time() - $last_submission;
    $wait_time = $config['rate_limit_minutes'] * 60;
    
    if ($time_diff < $wait_time) {
        $remaining = ceil(($wait_time - $time_diff) / 60);
        http_response_code(429);
        echo json_encode([
            'success' => false,
            'message' => "Please wait $remaining more minute(s) before sending another message."
        ]);
        exit();
    }
}

// Get and decode JSON input
$input = file_get_contents('php://input');
$data = json_decode($input, true);

if (!$data) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid request data']);
    exit();
}

// Validation function
function validate_input($data, $config) {
    $errors = [];
    
    // Name validation
    if (empty($data['name']) || strlen(trim($data['name'])) < 2) {
        $errors[] = 'Please provide a valid name';
    }
    
    // Email validation
    if (empty($data['email']) || !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'Please provide a valid email address';
    }
    
    // Subject validation
    $valid_subjects = ['freelance', 'full-time', 'consulting', 'collaboration', 'general'];
    if (empty($data['subject']) || !in_array($data['subject'], $valid_subjects)) {
        $errors[] = 'Please select a valid subject';
    }
    
    // Message validation
    if (empty($data['message']) || strlen(trim($data['message'])) < 10) {
        $errors[] = 'Please provide a message (minimum 10 characters)';
    } elseif (strlen($data['message']) > $config['max_message_length']) {
        $errors[] = 'Message is too long (maximum ' . $config['max_message_length'] . ' characters)';
    }
    
    // Check for potential spam patterns
    $spam_patterns = [
        '/\b(?:viagra|cialis|casino|lottery|winner|click here|free money)\b/i',
        '/\[url=.*?\]/i',
        '/<a\s+href=/i'
    ];
    
    foreach ($spam_patterns as $pattern) {
        if (preg_match($pattern, $data['message']) || preg_match($pattern, $data['name'])) {
            $errors[] = 'Message contains prohibited content';
            break;
        }
    }
    
    return $errors;
}

// Validate input
$validation_errors = validate_input($data, $config);
if (!empty($validation_errors)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Validation failed',
        'errors' => $validation_errors
    ]);
    exit();
}

// Sanitize input
$name = filter_var(trim($data['name']), FILTER_SANITIZE_STRING);
$email = filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL);
$subject = filter_var(trim($data['subject']), FILTER_SANITIZE_STRING);
$message = filter_var(trim($data['message']), FILTER_SANITIZE_STRING);

// Format subject line
$subject_map = [
    'freelance' => 'Freelance Project Inquiry',
    'full-time' => 'Full-time Opportunity',
    'consulting' => 'Consulting Services Request',
    'collaboration' => 'Collaboration Proposal',
    'general' => 'General Inquiry'
];
$email_subject = $config['subject_prefix'] . ($subject_map[$subject] ?? 'Contact Form Submission');

// Build email message
$email_body = "You have received a new message from your portfolio contact form.\n\n";
$email_body .= "========================================\n";
$email_body .= "SENDER INFORMATION\n";
$email_body .= "========================================\n";
$email_body .= "Name: $name\n";
$email_body .= "Email: $email\n";
$email_body .= "Subject: " . ($subject_map[$subject] ?? $subject) . "\n";
$email_body .= "IP Address: $client_ip\n";
$email_body .= "Date: " . date('Y-m-d H:i:s') . "\n\n";
$email_body .= "========================================\n";
$email_body .= "MESSAGE\n";
$email_body .= "========================================\n";
$email_body .= $message . "\n\n";
$email_body .= "========================================\n";
$email_body .= "This message was sent from your portfolio contact form at steven-gonzalez.com\n";

// Build HTML version (optional, for better formatting)
$email_body_html = '
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #3b82f6; color: white; padding: 20px; border-radius: 8px 8px 0 0; }
        .content { background: #f9fafb; padding: 20px; border: 1px solid #e5e7eb; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #6b7280; }
        .value { color: #111827; margin-top: 5px; }
        .message { background: white; padding: 15px; border-radius: 4px; margin-top: 20px; }
        .footer { font-size: 12px; color: #9ca3af; text-align: center; margin-top: 20px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h2 style="margin: 0;">New Contact Form Submission</h2>
        </div>
        <div class="content">
            <div class="field">
                <div class="label">Name:</div>
                <div class="value">' . htmlspecialchars($name) . '</div>
            </div>
            <div class="field">
                <div class="label">Email:</div>
                <div class="value"><a href="mailto:' . htmlspecialchars($email) . '">' . htmlspecialchars($email) . '</a></div>
            </div>
            <div class="field">
                <div class="label">Subject:</div>
                <div class="value">' . htmlspecialchars($subject_map[$subject] ?? $subject) . '</div>
            </div>
            <div class="field">
                <div class="label">Date:</div>
                <div class="value">' . date('F j, Y \a\t g:i A') . '</div>
            </div>
            <div class="message">
                <div class="label">Message:</div>
                <div class="value" style="margin-top: 10px; white-space: pre-wrap;">' . htmlspecialchars($message) . '</div>
            </div>
        </div>
        <div class="footer">
            <p>This message was sent from your portfolio contact form at steven-gonzalez.com</p>
            <p>Sender IP: ' . htmlspecialchars($client_ip) . '</p>
        </div>
    </div>
</body>
</html>';

// Email headers
$headers = [
    'From: ' . $config['from_name'] . ' <' . $config['from_email'] . '>',
    'Reply-To: ' . $name . ' <' . $email . '>',
    'X-Mailer: PHP/' . phpversion(),
    'MIME-Version: 1.0',
    'Content-Type: multipart/alternative; boundary="' . md5(time()) . '"'
];

// Build multipart message
$boundary = md5(time());
$full_message = "--$boundary\r\n";
$full_message .= "Content-Type: text/plain; charset=UTF-8\r\n\r\n";
$full_message .= $email_body . "\r\n";
$full_message .= "--$boundary\r\n";
$full_message .= "Content-Type: text/html; charset=UTF-8\r\n\r\n";
$full_message .= $email_body_html . "\r\n";
$full_message .= "--$boundary--";

// Send email
$mail_sent = mail(
    $config['to_email'],
    $email_subject,
    $full_message,
    implode("\r\n", $headers)
);

// Response
if ($mail_sent) {
    // Update rate limit
    $_SESSION[$rate_limit_key] = time();
    
    // Log successful submission (optional)
    error_log("Contact form submission from: $name <$email>");
    
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Thank you for your message! I will respond within 24 hours.'
    ]);
} else {
    error_log("Failed to send email from contact form: $name <$email>");
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Sorry, there was an error sending your message. Please try again or email directly.'
    ]);
}
?>