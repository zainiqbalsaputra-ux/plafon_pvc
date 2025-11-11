/* =========================================================
   script_owner.js
   Fungsi: Semua logika dashboard & kontrol admin untuk OWNER
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role");

  // Cek login dan role
  if (!username || role !== "owner") {
    window.location.href = "login.html";
    return;
  }

  const userEl = document.getElementById("username");
  if (userEl) userEl.textContent = username;

  const path = window.location.pathname;
  if (path.includes("dashboard_owner")) muatDataBarang();
  if (path.includes("owner_history")) muatHistory();
  if (path.includes("owner_admin")) muatAdmin();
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

      let total = 0;
      data.forEach((barang, index) => {
        const row = tbody.insertRow();
        row.insertCell(0).textContent = index + 1;
        row.insertCell(1).textContent = barang.nama_barang;
        row.insertCell(2).textContent = barang.kode_barang;
        row.insertCell(3).textContent = barang.stok_barang;
        total += parseInt(barang.stok_barang);
      });

      const totalStokEl = document.getElementById("totalStok");
      if (totalStokEl) totalStokEl.textContent = total;
    })
    .catch(err => console.error("Error ambil data barang:", err));
}

/* ------------------------
   Ambil History Stok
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
   Ambil Daftar Admin
------------------------ */
function muatAdmin() {
  fetch("ambil_admin.php")
    .then(res => res.json())
    .then(data => {
      const tbody = document.getElementById("tabelAdmin");
      if (!tbody) return;
      tbody.innerHTML = "";

      data.forEach((admin, index) => {
        const row = tbody.insertRow();
        row.insertCell(0).textContent = index + 1;
        row.insertCell(1).textContent = admin.username;

        const aksi = row.insertCell(2);
        const btnHapus = document.createElement("button");
        btnHapus.textContent = "Hapus";
        btnHapus.className = "delete-btn";
        btnHapus.onclick = () => hapusAdmin(admin.id);
        aksi.appendChild(btnHapus);
      });
    })
    .catch(err => console.error("Error ambil admin:", err));
}

/* ------------------------
   Hapus Admin
------------------------ */
function hapusAdmin(id) {
  if (!confirm("Yakin ingin menghapus admin ini?")) return;

  fetch("hapus_admin.php", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `id=${encodeURIComponent(id)}`
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        alert("✅ Admin berhasil dihapus!");
        muatAdmin();
      } else {
        alert("❌ " + (data.message || "Gagal hapus admin"));
      }
    })
    .catch(err => console.error("Error hapus admin:", err));
}