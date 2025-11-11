<?php
include 'koneksi.php';
header('Content-Type: application/json');

$username = $_POST['username'] ?? '';
$password = $_POST['password'] ?? '';

$query = mysqli_query($koneksi, "SELECT * FROM users WHERE username='$username' AND password='$password'");

if (!$query) {
    echo json_encode(["success" => false, "message" => "Query error: " . mysqli_error($koneksi)]);
    exit;
}

if (mysqli_num_rows($query) > 0) {
    $data = mysqli_fetch_assoc($query);
    $_SESSION['username'] = $data['username'];
    $_SESSION['role'] = $data['role'];

    echo json_encode([
        "success" => true,
        "role" => $data['role'],
        "username" => $data['username']
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Username atau password salah!"
    ]);
}
?>