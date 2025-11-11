/* =========================================================
   script_admin.js
   Fungsi: Semua logika dashboard dan riwayat stok untuk ADMIN
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role");

  // Validasi role login
  if (!username || role !== "admin") {
    window.location.href = "login.html";
    return;
  }

  // Tampilkan username di dashboard
  const userEl = document.getElementById("username");
  if (userEl) userEl.textContent = username;

  // Deteksi halaman yang sedang dibuka
  const path = window.location.pathname;
  if (path.includes("dashboard_admin")) {
    muatDataBarang();
    aktifkanFormEvents();
  } else if (path.includes("admin_history")) {
    muatHistory();
  }
});

/* ------------------------
   Fungsi Logout
------------------------ */
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}

/* ------------------------
   Ambil Data Barang
------------------------ */
function muatDataBarang() {
  fetch("ambil_barang.php")
    .then(res => res.json())
    .then(data => {
      const tbody = document.getElementById("tabelBody");
      if (!tbody) return;
      tbody.innerHTML = "";

      data.forEach((barang, index) => {
        const row = tbody.insertRow();
        row.insertCell(0).textContent = index + 1;
        row.insertCell(1).textContent = barang.nama_barang;
        row.insertCell(2).textContent = barang.kode_barang;
        row.insertCell(3).textContent = barang.stok_barang;

        // Tombol hapus
        const aksi = row.insertCell(4);
        const btnHapus = document.createElement("button");
        btnHapus.textContent = "Hapus";
        btnHapus.className = "delete-btn";
        btnHapus.onclick = () => hapusBarang(barang.kode_barang);
        aksi.appendChild(btnHapus);
      });
    })
    .catch(err => console.error("❌ Gagal ambil data:", err));
}

/* ------------------------
   Tambah Barang
------------------------ */
function tambahBarang() {
  const nama = document.getElementById("namaBarang").value.trim();
  const kode = document.getElementById("kodeBarang").value.trim();
  const jumlahStr = document.getElementById("jumlahStok").value.trim();
  const jumlah = parseInt(jumlahStr, 10);

  if (!nama || !kode || isNaN(jumlah) || jumlah === 0) {
    alert("⚠️ Isi semua kolom dengan benar (jumlah tidak boleh 0)!");
    return;
  }

  fetch("tambah_barang.php", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `namaBarang=${encodeURIComponent(nama)}&kodeBarang=${encodeURIComponent(kode)}&jumlahStok=${jumlah}`
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        alert("✅ Barang berhasil ditambahkan!");
        // Optimistic UI update: langsung tampil sebelum refresh tabel
        const tbody = document.getElementById("tabelBody");
        const row = tbody.insertRow(0);
        row.innerHTML = `
          <td>New</td>
          <td>${nama}</td>
          <td>${kode}</td>
          <td>${jumlah}</td>
          <td><button class="delete-btn" onclick="hapusBarang('${kode}')">Hapus</button></td>
        `;
        setTimeout(muatDataBarang, 300); // update real data setelah delay
        resetForm();
      } else {
        alert("❌ " + (data.message || "Gagal menyimpan barang"));
      }
    })
    .catch(err => console.error("Error tambah barang:", err));
}

/* ------------------------
   Hapus Barang
------------------------ */
function hapusBarang(kode) {
  if (!confirm(`Yakin ingin menghapus barang ${kode}?`)) return;

  fetch("hapus_barang.php", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `kodeBarang=${encodeURIComponent(kode)}`
  })
    .then(res => res.json())
    .then(data => {
      alert(data.message || "Barang berhasil dihapus!");
      muatDataBarang();
    })
    .catch(err => console.error("Error hapus barang:", err));
}

/* ------------------------
   Muat History Stok
------------------------ */
function muatHistory() {
  fetch("ambil_history.php")
    .then(res => res.json())
    .then(data => {
      const tbody = document.getElementById("tabelHistory");
      if (!tbody) return;
      tbody.innerHTML = "";

      data.forEach((item, index) => {
        const row = tbody.insertRow();
        row.insertCell(0).textContent = index + 1;
        row.insertCell(1).textContent = item.kode_barang;
        row.insertCell(2).textContent = item.perubahan;
        row.insertCell(3).textContent = item.keterangan;
        row.insertCell(4).textContent = item.tanggal;
      });
    })
    .catch(err => console.error("Error ambil history:", err));
}

/* ------------------------
   Form Event (Enter & Button)
------------------------ */
function aktifkanFormEvents() {
  const btnTambah = document.getElementById("btnTambah");
  const stokInput = document.getElementById("jumlahStok");

  if (btnTambah) btnTambah.addEventListener("click", tambahBarang);
  if (stokInput) {
    stokInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") tambahBarang();
    });
  }
}

/* ------------------------
   Reset form input
------------------------ */
function resetForm() {
  document.getElementById("namaBarang").value = "";
  document.getElementById("kodeBarang").value = "";
  document.getElementById("jumlahStok").value = "";
}