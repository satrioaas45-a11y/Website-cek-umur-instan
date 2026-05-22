const inputNama = document.getElementById('nama');
const popup = document.getElementById('popup');
const hasilText = document.getElementById('hasilText');

const inputTanggal = document.getElementById('tanggalLahir');
const inputBulan = document.getElementById('bulanLahir');
const inputTahun = document.getElementById('tahunLahir');
const btnTebak = document.getElementById('btnTebak');

btnTebak.addEventListener('click', function () {

    const nama = inputNama.value;
    const tanggal = parseInt(inputTanggal.value);
    const bulan = parseInt(inputBulan.value);
    const tahun = parseInt(inputTahun.value);

    // Validasi
    if (nama === "" || isNaN(tanggal) || isNaN(bulan) || isNaN(tahun)) {

        hasilText.innerHTML = `
        ⚠️ Isi dulu semua data ya!
        `;

        popup.style.display = "flex";

        return;
    }

    // Ambil tanggal sekarang
    const hariIni = new Date();

    const tahunSekarang = hariIni.getFullYear();
    const bulanSekarang = hariIni.getMonth() + 1;
    const tanggalSekarang = hariIni.getDate();

    // Hitung umur
    let umur = tahunSekarang - tahun;

    if (
        bulanSekarang < bulan ||
        (bulanSekarang === bulan && tanggalSekarang < tanggal)
    ) {
        umur--;
    }

    // Output popup
    hasilText.innerHTML = `
    👤 Nama: <b>${nama}</b><br><br>

    🎂 Umur Kamu:
    <b>${umur} Tahun</b><br><br>

    😭 Tenang aja...
    kita gak bakal kasih tau umur kamu ke teman.
    `;

    popup.style.display = "flex";

});

/* Function tutup popup */
function tutupPopup() {
    popup.style.display = "none";
}