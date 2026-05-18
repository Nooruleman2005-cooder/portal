<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

include "db.php";

$raw = file_get_contents("php://input");
$data = json_decode($raw, true);

$email = trim($data['email'] ?? '');

if (empty($email)) {
    echo json_encode([
        "status" => "error",
        "message" => "Email is required"
    ]);
    exit();
}

$sql = "SELECT * FROM users WHERE email='$email'";
$result = mysqli_query($conn, $sql);
$user = mysqli_fetch_assoc($result);

if (!$user) {
    echo json_encode([
        "status" => "error",
        "message" => "User not found"
    ]);
    exit();
}

$token = bin2hex(random_bytes(16));

$update = "UPDATE users SET reset_token='$token' WHERE email='$email'";
mysqli_query($conn, $update);

// RESET LINK (IMPORTANT)
$link = "http://localhost:5173/reset-password?token=" . $token;

// EMAIL SEND (simple PHP mail)
$subject = "Password Reset Link";
$message = "Click to reset password: " . $link;
$headers = "From: noreply@portal.com";

mail($email, $subject, $message, $headers);

echo json_encode([
    "status" => "success",
    "message" => "Reset link sent to email"
]);

?>