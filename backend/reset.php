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

$data = json_decode(file_get_contents("php://input"));

$token = trim($data->token ?? '');
$password = $data->password ?? '';

if (empty($token) || empty($password)) {
    echo json_encode([
        "status" => "error",
        "message" => "Token and password required"
    ]);
    exit();
}

if (strlen($password) < 6) {
    echo json_encode([
        "status" => "error",
        "message" => "Password must be at least 6 characters"
    ]);
    exit();
}

$sql = "SELECT * FROM users WHERE reset_token='$token'";
$result = mysqli_query($conn, $sql);
$user = mysqli_fetch_assoc($result);

if (!$user) {
    echo json_encode([
        "status" => "error",
        "message" => "Invalid or expired token"
    ]);
    exit();
}

$hashed = password_hash($password, PASSWORD_DEFAULT);

$update = "UPDATE users 
SET password='$hashed', reset_token=NULL 
WHERE reset_token='$token'";

mysqli_query($conn, $update);

echo json_encode([
    "status" => "success",
    "message" => "Password updated successfully"
]);

?>