<?php
include 'koneksi.php';

$result = mysqli_query($koneksi, "SELECT id, username FROM users WHERE role='admin'");
$data = [];

while ($row = mysqli_fetch_assoc($result)) {
    $data[] = $row;
}

echo json_encode($data);
?>