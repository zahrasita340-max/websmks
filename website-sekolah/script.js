// Fungsi untuk memuat data tersimpan dari LocalStorage saat halaman dibuka
document.addEventListener("DOMContentLoaded", function () {
    // Sinkronisasi teks umum
    if (localStorage.getItem('saved_judul')) {
        const el = document.getElementById('welcome-title');
        if (el) el.innerHTML = localStorage.getItem('saved_judul');
    }
    if (localStorage.getItem('saved_desc')) {
        const el = document.getElementById('welcome-desc');
        if (el) el.innerHTML = localStorage.getItem('saved_desc');
    }

    // Sinkronisasi gambar guru / utama
    if (localStorage.getItem('guru_img')) {
        const el = document.getElementById('guru-img');
        if (el) el.src = localStorage.getItem('guru_img');
    }
    if (localStorage.getItem('lingkungan_img')) {
        const el = document.getElementById('lingkungan-img');
        if (el) el.src = localStorage.getItem('lingkungan_img');
    }

    // Sinkronisasi Halaman Teknik Grida (Jurusan 1 - 4)
    for (let i = 1; i <= 4; i++) {
        if (localStorage.getItem('j' + i + '_img')) {
            const imgEl = document.getElementById('j' + i + '-img');
            if (imgEl) imgEl.src = localStorage.getItem('j' + i + '_img');
        }
        if (localStorage.getItem('j' + i + '_title')) {
            const titleEl = document.getElementById('j' + i + '-title');
            if (titleEl) titleEl.innerHTML = localStorage.getItem('j' + i + '_title');
        }
        if (localStorage.getItem('j' + i + '_desc')) {
            const descEl = document.getElementById('j' + i + '-desc');
            if (descEl) descEl.innerHTML = localStorage.getItem('j' + i + '_desc');
        }
    }
});