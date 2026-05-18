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
   1. CHECK IF DATA RECEIVED
================================*/
if(!$data){
    echo json_encode([
        "status" => "error",
        "message" => "No data received"
    ]);
    exit();
}

$name = trim($data->name ?? '');
$email = trim($data->email ?? '');
$password = $data->password ?? '';

/* ===============================
   2. EMPTY FIELD VALIDATION
================================*/
if(empty($name) || empty($email) || empty($password)){
    echo json_encode([
        "status" => "error",
        "message" => "All fields are required"
    ]);
    exit();
}

/* ===============================
   3. NAME VALIDATION (ONLY LETTERS)
================================*/
if(!preg_match("/^[a-zA-Z\s]+$/", $name)){
    echo json_encode([
        "status" => "error",
        "message" => "Name only contain letters"
    ]);
    exit();
}

/* ===============================
   4. EMAIL VALIDATION
================================*/
if(!filter_var($email, FILTER_VALIDATE_EMAIL)){
    echo json_encode([
        "status" => "error",
        "message" => "Invalid email format"
    ]);
    exit();
}

/* ===============================
   5. PASSWORD LENGTH CHECK
================================*/
if(strlen($password) < 6){
    echo json_encode([
        "status" => "error",
        "message" => "Password must be at least 6 characters"
    ]);
    exit();
}

/* ===============================
   6. DUPLICATE EMAIL CHECK
================================*/
$checkEmail = "SELECT * FROM users WHERE email='$email'";
$resultCheck = mysqli_query($conn, $checkEmail);

if(mysqli_num_rows($resultCheck) > 0){
    echo json_encode([
        "status" => "error",
        "message" => "Email already exists"
    ]);
    exit();
}

/* ===============================
   7. PASSWORD HASHING
================================*/
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

/* ===============================
   8. INSERT INTO DATABASE
================================*/
$sql = "INSERT INTO users (name, email, password)
VALUES ('$name', '$email', '$hashedPassword')";

$result = mysqli_query($conn, $sql);

/* ===============================
   9. RESPONSE
================================*/
if($result){
    echo json_encode([
        "status" => "success",
        "message" => "User registered successfully"
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "message" => "Something went wrong"
    ]);
}

?>