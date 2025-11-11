<?php
include 'koneksi.php';
session_start();

if ($_SESSION['role'] !== 'admin') {
  echo json_encode(["success" => false, "message" => "Hanya admin yang boleh menambah barang"]);
  exit;
}

$namaBarang = $_POST['namaBarang'] ?? '';
$kodeBarang = $_POST['kodeBarang'] ?? '';
$jumlahStok = (int) ($_POST['jumlahStok'] ?? 0);

if (!$namaBarang || !$kodeBarang || !$jumlahStok) {
  echo json_encode(["success" => false, "message" => "Data tidak lengkap"]);
  exit;
}

$cek = mysqli_query($koneksi, "SELECT * FROM db_barang WHERE kode_barang='$kodeBarang'");
$keterangan = "";

if (mysqli_num_rows($cek) > 0) {
    $row = mysqli_fetch_assoc($cek);
    $stokLama = (int) $row['stok_barang'];
    $stokBaru = $stokLama + $jumlahStok;
    $keterangan = ($jumlahStok > 0) ? "Barang Masuk" : "Barang Keluar";
    mysqli_query($koneksi, "UPDATE db_barang SET stok_barang=$stokBaru WHERE kode_barang='$kodeBarang'");
} else {
    mysqli_query($koneksi, "INSERT INTO db_barang (nama_barang, kode_barang, stok_barang) VALUES ('$namaBarang', '$kodeBarang', '$jumlahStok')");
    $keterangan = "Barang Masuk (baru)";
}

mysqli_query($koneksi, "INSERT INTO db_history_stok (kode_barang, perubahan, keterangan)
                        VALUES ('$kodeBarang', '$jumlahStok', '$keterangan')");

echo json_encode(["success" => true]);
?>