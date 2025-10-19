document.getElementById("Form").addEventListener('submit', function(event) {
    event.preventDefault();

    let nama = document.getElementById("Nama").value.trim();
    let email = document.getElementById("Email").value.trim();
    let password = document.getElementById("Password").value;
    let errorMsg = document.getElementById("errorMsg");

    // Reset pesan error
    errorMsg.textContent = '';

    // Regex untuk validasi email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validasi input kosong
    if (!nama || !email || !password) {
        errorMsg.textContent = 'Semua kolom wajib diisi!';
        return;
    }

    // Validasi format email
    if (!emailPattern.test(email)) {
        errorMsg.textContent = 'Format email tidak valid (contoh: nama@domain.com)';
        return;
    }

    // Validasi panjang password
    if (password.length < 8) {
        errorMsg.textContent = 'Password harus minimal 8 karakter!';
        return;
    }

    // Jika semua validasi lolos
    alert('Formulir berhasil dikirim!');
});
