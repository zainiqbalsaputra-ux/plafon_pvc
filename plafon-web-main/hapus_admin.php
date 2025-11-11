<?php
include 'koneksi.php';
session_start();

if (!isset($_SESSION['role']) || $_SESSION['role'] !== 'owner') {
  echo json_encode(["success" => false, "message" => "Hanya owner yang bisa menghapus admin"]);
  exit;
}

$id = $_POST['id'] ?? '';
if (!$id) {
  echo json_encode(["success" => false, "message" => "ID admin tidak ditemukan"]);
  exit;
}

$hapus = mysqli_query($koneksi, "DELETE FROM users WHERE id='$id' AND role='admin'");
if ($hapus) {
  echo json_encode(["success" => true, "message" => "Admin berhasil dihapus"]);
} else {
  echo json_encode(["success" => false, "message" => mysqli_error($koneksi)]);
}
?>