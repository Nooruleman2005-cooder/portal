<?php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

header("Content-Type: application/json");

include "db.php";

$data = json_decode(file_get_contents("php://input"));

/* ===============================
   1. CHECK DATA RECEIVED
================================*/
if(!$data){
    echo json_encode([
        "status" => "error",
        "message" => "No data received"
    ]);
    exit();
}

$email = trim($data->email ?? '');
$password = $data->password ?? '';

/* ===============================
   2. EMPTY FIELD VALIDATION
================================*/
if(empty($email) || empty($password)){
    echo json_encode([
        "status" => "error",
        "message" => "Email and password are required"
    ]);
    exit();
}

/* ===============================
   3. EMAIL FORMAT VALIDATION
================================*/
if(!filter_var($email, FILTER_VALIDATE_EMAIL)){
    echo json_encode([
        "status" => "error",
        "message" => "Invalid email format"
    ]);
    exit();
}

/* ===============================
   4. CHECK USER EXISTS
================================*/
$sql = "SELECT * FROM users WHERE email='$email'";
$result = mysqli_query($conn, $sql);

$user = mysqli_fetch_assoc($result);

if(!$user){
    echo json_encode([
        "status" => "error",
        "message" => "User not found"
    ]);
    exit();
}

/* ===============================
   5. PASSWORD CHECK
================================*/
if(!password_verify($password, $user['password'])){
    echo json_encode([
        "status" => "error",
        "message" => "Incorrect password"
    ]);
    exit();
}

/* ===============================
   6. SUCCESS RESPONSE
================================*/
echo json_encode([
    "status" => "success",
    "message" => "Login successful",
    "user" => [
        "id" => $user['id'],
        "name" => $user['name'],
        "email" => $user['email']
    ]
]);

?>