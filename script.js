document.getElementById('formTransaksi')?.addEventListener('submit', function (e) {
  e.preventDefault();

  const nama = document.getElementById('nama').value;
  const email = document.getElementById('email').value;
  const produk = document.getElementById('produk').value;
  const jumlah = document.getElementById('jumlah').value;

  // Simpan data ke localStorage
  localStorage.setItem('nama', nama);
  localStorage.setItem('email', email);
  localStorage.setItem('produk', produk);
  localStorage.setItem('jumlah', jumlah);

  // Redirect ke halaman invoice
  window.location.href = 'invoice.html';
});
