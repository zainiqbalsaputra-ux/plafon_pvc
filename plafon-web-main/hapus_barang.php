<?php
include 'koneksi.php';
session_start();

if ($_SESSION['role'] !== 'admin') {
  echo json_encode(["success" => false, "message" => "Hanya admin yang boleh menghapus barang"]);
  exit;
}

$kodeBarang = $_POST['kodeBarang'] ?? '';
if (!$kodeBarang) {
  echo json_encode(["success" => false, "message" => "Kode barang tidak ditemukan!"]);
  exit;
}

$hapusBarang = mysqli_query($koneksi, "DELETE FROM db_barang WHERE kode_barang='$kodeBarang'");
if ($hapusBarang) {
  mysqli_query($koneksi, "INSERT INTO db_history_stok (kode_barang, perubahan, keterangan)
                          VALUES ('$kodeBarang', 0, 'Barang Dihapus')");
  echo json_encode(["success" => true]);
} else {
  echo json_encode(["success" => false, "message" => mysqli_error($koneksi)]);
}
?>