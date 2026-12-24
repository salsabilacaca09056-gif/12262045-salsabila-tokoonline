// ===== 1. DATA PRODUK (array berisi object) =====
// harga = angka untuk hitungan (harga terendah kalau ada kisaran)
// hargaLabel = tulisan harga yang tampil dikartu
var produk = [
    { id: 1, nama: "Kendi", harga: 55000, hargaLabel: "Rp55.000", kategori: "Kendi", gambar: "images/kendi.jpeg" },
    { id: 2, nama: "Poci Set", harga: 65000, hargaLabel: "Rp65.000", kategori: "Peralatan Dapur", gambar: "images/poci set.jpeg" },
    { id: 3, nama: "Wajan Set", harga: 120000, hargaLabel: "Rp120.000", kategori: "Peralatan Dapur", gambar: "images/wajan set.jpeg"},
    { id: 4, nama: "Pot Anggrek", harga: 15000, hargaLabel: "Rp15.000-Rp20.000", kategori: "Pot", gambar: "images/pot anggrek.jpeg" },
    { id: 5, nama: "Pakan Kelinci", harga: 8000, hargaLabel: "Rp8.000-Rp10.000", kategori: "Lainnya", gambar: "images/pakan kelinci.jpeg"},
    { id: 6, nama: "Celengan Tanah Jadul", harga: 20000, hargaLabel: "Rp20.000", kategori: "Dekorasi", gambar: "images/celengan tanah jadul.jpeg" },
    { id: 7, nama: "Gentong Dawet", harga: 50000, hargaLabel: "Rp50.000-Rp80.000", kategori: "Peralatan Dapur", gambar: "images/gentong dawet.jpeg" },
    { id: 8, nama: "Tempat Jamu", harga: 35000, hargaLabel: "Rp35.000-Rp45.000", kategori: "Peralatan Dapur", gambar: "images/tempat jamu.jpeg" },
    { id: 9, nama: "Panci Tanah Liat", harga: 35000, hargaLabel: "Rp35.000-Rp50.000", kategori: "Peralatan Dapur", gambar: "images/panci tanah liat.jpeg" },
    { id: 10, nama: "Tungku Bara", harga: 75000, hargaLabel: "Rp75.000-Rp115.000", kategori: "Peralatan Dapur", gambar: "images/tungku bara.jpeg" },
    { id: 11, nama: "Guci", harga: 60000, hargaLabel: "Rp60.000-Rp120.000", kategori: "Dekorasi", gambar: "images/guci.jpeg" }
];

var daftarKategori = ["Semua", "Kendi", "Peralatan Dapur", "Dekorasi", "Pot", "Lainnya"];
var kategoriDipilih = "Semua";
var keranjang = [];   // isinya object: {id: 1, jumlah: 2} 


// ===== 2. FUNGSI BANTU =====
function rupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}
function cariProduk(id) {
    for (var i = 0; i < produk.length; i++) {
        if (produk[i].id == id) {
            return produk[i];
        }
    }
}
function hariIni() {
    var d = new Date();
    var bulan = d.getMonth() + 1;
    var tanggal = d.getDate();
    if (bulan < 10) { bulan = "0" + bulan; }
    if (tanggal < 10) { tanggal = "0" + tanggal; }
    return d.getFullYear() + "-" + bulan + "-" + tanggal;
}

// ===== 3. KERANJANG =====
function ambilKeranjang() {
    var data = localStorage.getItem("keranjangGasalgi");
    if (data != null) {
        keranjang = JSON.parse(data);
    } else {
        keranjang = [];
    }
}
function simpanKeranjang() {
    localStorage.setItem("keranjangGasalgi", JSON.stringify(keranjang));
    tampilBadge();
}
function tampilBadge() {
    var total = 0;
    for (var i = 0; i < keranjang.length; i++) {
        total = total + keranjang[i].jumlah;
    }
    document.getElementById("badge").innerHTML = total;
}
function tambahKeranjang(id) {
    id = Number(id);
    var ketemu = false;
    for (var i = 0; i < keranjang.length; i++) {
        if (keranjang[i].id == id) {
            keranjang[i].jumlah = keranjang[i].jumlah + 1;
            ketemu = true;
        }
    }
    if (ketemu == false) {
        keranjang.push({ id: id, jumlah: 1 });
    }
    simpanKeranjang();
    alert(cariProduk(id).nama + " ditambahkan ke keranjang");
}
function ubahJumlah(id, perubahan) {
    for (var i = 0; i < keranjang.length; i++) {
        if (keranjang[i].id == id) {
            keranjang[i].jumlah = keranjang[i].jumlah + perubahan;
            if (keranjang[i].jumlah <= 0) {
                keranjang.splice(i, 1);
            }
            break;
        }
    }
    simpanKeranjang();
    tampilKeranjang();
}
function hapusItem(id) {
    for (var i = 0; i < keranjang.length; i++) {
        if (keranjang[i].id == id) {
            keranjang.splice(i, 1);
            break;
        }
    }
    simpanKeranjang();
    tampilKeranjang();
}
function hitungTotal() {
    var total = 0;
    for (var i = 0; i < keranjang.length; i++) {
        var p = cariProduk(keranjang[i].id);
        total = total + p.harga * keranjang[i].jumlah;
    }
    return total;
}

// supaya tombol "Tambah ke Keranjang" (yang punya data-add) bisa diklik
function pasangTombol() {
    var semuaTombol = document.querySelectorAll("[data-add]");
    for (var i = 0; i < semuaTombol.length; i++) {
        semuaTombol[i].onclick = function () {
            tambahKeranjang(this.getAttribute("data-add"));
        };
    }
}

// ===== 4. HALAMAN KATALOG: tampilproduk, cari, filter =====
function kartuProduk(p) {
    var media = p.gambar ? '<img src="' + p.gambar + '" alt="' + p.nama + '">' : (p.ikon || "🏺");
    return '<div class="card">' +
        '<div class="gambar-produk">' + media + '</div>' +
        '<h3>' + p.nama + '</h3>' +
        '<p>' + p.hargaLabel + '</p>' +
        '<small>Kategori: ' + p.kategori + '</small>' +
        '<button data-add="' + p.id + '">Tambah ke Keranjang</button>' +
        '</div>';
}
function pilihKategori(nomor) {
    kategoriDipilih = daftarKategori[nomor];
    tampilKatalog();
}
function tampilKatalog() {
    // tombol filter kategori
    var tombol = "";
    for (var i = 0; i < daftarKategori.length; i++) {
        var kelas = "";
        if (daftarKategori[i] == kategoriDipilih) {
            kelas = ' class="aktif"';
        }
        tombol = tombol + '<button' + kelas + ' onclick="pilihKategori(' + i + ')">' + daftarKategori[i] + '</button>';
    }
    document.getElementById("filter").innerHTML = tombol;

    // saring produk berdasarkan kategori dan kata pencarian
    var kataCari = document.getElementById("cari").value.toLowerCase();
    var hasil = "";
    var jumlahTampil = 0;
    for (var j = 0; j < produk.length; j++) {
        var cocokKategori = (kategoriDipilih == "Semua" || produk[j].kategori == kategoriDipilih);
        var cocokNama = (produk[j].nama.toLowerCase().indexOf(kataCari) != -1);
        if (cocokKategori && cocokNama) {
            hasil = hasil + kartuProduk(produk[j]);
            jumlahTampil = jumlahTampil + 1;
        }
    }
    if (jumlahTampil == 0) {
        hasil = '<p class="kosong">Produk tidak ditemukan.</p>';
    }
    document.getElementById("daftar-produk").innerHTML = hasil;
    document.getElementById("info").innerHTML = "Menampilkan " + jumlahTampil + " produk";
    pasangTombol();
}
function mulaiKatalog() {
    // kalau dibuka dari Beranda, contoh alamatnya: katalog.html?kategori=Pot
    var alamat = window.location.search;
    if (alamat.indexOf("kategori=") != -1) {
        kategoriDipilih = decodeURIComponent(alamat.split("kategori=")[1]);
    }
    document.getElementById("cari").oninput = tampilKatalog;
    tampilKatalog();
}

// 5. HALAMAN KERANJANG
function tampilKeranjang() {
    var daftar = document.getElementById("keranjang-list");
    var kotakTotal = document.getElementById("total-box");

    if (keranjang.length == 0) {
        daftar.innerHTML = '<p class="kosong">Keranjang belanja masih kosong.</p>';
        kotakTotal.innerHTML = '<h3>Total: Rp0</h3>';
        return;
    }
    var isi = "";
    var adaKisaran = false;
    for (var i = 0; i < keranjang.length; i++) {
        var p = cariProduk(keranjang[i].id);
        var subtotal = p.harga * keranjang[i].jumlah;
        var media = p.gambar ? '<img src="' + p.gambar + '" alt="' + p.nama + '">' : (p.ikon || "");
        if (p.hargaLabel.indexOf("-") != -1) {
            adaKisaran = true;
        }
        isi = isi + '<div class="item">' +
            '<div class="ikon">' + media + '</div>' +
            '<div><h3>' + p.nama + '</h3><small>' + p.hargaLabel + '</small></div>' +
            '<div class="jumlah">' +
            '<button onclick="ubahJumlah(' + p.id + ', -1)">-</button>' +
            '<span>' + keranjang[i].jumlah + '</span>' +
            '<button onclick="ubahJumlah(' + p.id + ', 1)">+</button>' +
            '</div>' +
            '<strong>' + rupiah(subtotal) + '</strong>' +
            '<button class="hapus" onclick="hapusItem(' + p.id + ')">🗑️</button>' +
            '</div>';
    }
    daftar.innerHTML = isi;

    var teksTotal = '<h3>Total: ' + rupiah(hitungTotal()) + '</h3>';
    if (adaKisaran) {
        teksTotal = teksTotal + '<p><small>Harga kisaran dihitung dari harga terendah. Harga pasti dikonfirmasi di toko.</small></p>';
    }
    teksTotal = teksTotal + '<a href="checkout.html" class="btn">Checkout</a>';
    kotakTotal.innerHTML = teksTotal;
}

// 6. HALAMAN CHECKOUT
function buatRingkasan() {
    var teks = "";
    for (var i = 0; i < keranjang.length; i++) {
        var p = cariProduk(keranjang[i].id);
        teks = teks + '<div class="ringkasan-baris"><span>' + p.nama + ' x ' + keranjang[i].jumlah + '</span>' +
            '<span>' + rupiah(p.harga * keranjang[i].jumlah) + '</span></div>';
    }
    teks = teks + '<div class="ringkasan-baris"><b>Total</b><b>' + rupiah(hitungTotal()) + '</b></div>';
    return teks;
}
function tampilCheckout() {
    if (keranjang.length == 0) {
        document.getElementById("checkout-area").innerHTML =
            '<p class="kosong">Keranjang masih kosong, belum ada yang bisa dipesan.<br><br>' +
            '<a class="btn" href="katalog.html">Lihat Katalog</a></p>';
        return;
    }
    document.getElementById("ringkasan").innerHTML = buatRingkasan();
    document.getElementById("tanggal").min = hariIni();
    document.getElementById("form-checkout").onsubmit = function (event) {
        event.preventDefault();
        prosesCheckout();
    };
}
function prosesCheckout() {
    var nama = document.getElementById("nama").value.trim();
    var hp = document.getElementById("hp").value.trim();
    var tanggal = document.getElementById("tanggal").value;
    var bayar = document.getElementById("bayar").value;
    var benar = true;

    document.getElementById("err-nama").innerHTML = "";
    document.getElementById("err-hp").innerHTML = "";
    document.getElementById("err-tanggal").innerHTML = "";
    document.getElementById("err-bayar").innerHTML = "";

    if (nama.length < 3) {
        document.getElementById("err-nama").innerHTML = "Nama minimal 3 huruf.";
        benar = false;
    }
    if (isNaN(hp) || hp.length < 10 || hp.length > 13 || hp.indexOf("08") != 0) {
        document.getElementById("err-hp").innerHTML = "Nomor WhatsApp harus angka, diawali 08, 10-13 digit.";
        benar = false;
    }
    if (tanggal == "") {
        document.getElementById("err-tanggal").innerHTML = "Tanggal ambil harus diisi.";
        benar = false;
    } else if (tanggal < hariIni()) {
        document.getElementById("err-tanggal").innerHTML = "Tanggal tidak boleh sebelum hari ini.";
        benar = false;
    }
    if (bayar == "") {
        document.getElementById("err-bayar").innerHTML = "Pilih metode pembayaran.";
        benar = false;
    }
    if (benar == false) {
        return;
    }
    var kode = "GSL-" + Math.floor(Math.random() * 900000 + 100000);
    document.getElementById("checkout-area").innerHTML =
        '<div class="kotak sukses">' +
        '<h3>Pesanan Berhasil Dibuat</h3>' +
        '<p>Terima kasih, ' + nama + '!</p>' +
        '<p>Kode pesanan: <b>' + kode + '</b></p>' +
        buatRingkasan() +
        '<p>Ambil pesanan di toko pada tanggal ' + tanggal + '.</p>' +
        '<p>Pembayaran: ' + bayar + '</p><br>' +
        '<a class="btn" href="index.html">Kembali ke Beranda</a>' +
        '</div>';
    keranjang = [];
    simpanKeranjang();
}

// 7. MENJALANKAN SESUAI HALAMAN
var halaman = document.body.getAttribute("data-page");

ambilKeranjang();
tampilBadge();
pasangTombol();

if (halaman == "katalog") {
    mulaiKatalog();
}
if (halaman == "keranjang") {
    tampilKeranjang();
}
if (halaman == "checkout") {
    tampilCheckout();
}