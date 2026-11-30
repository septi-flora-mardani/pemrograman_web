document.addEventListener('DOMContentLoaded', () => {
  const form2 = document.getElementById('form-pesanan-2');
  const kendaraanEl = document.getElementById('pilih-kendaraan');
  const hariEl = document.getElementById('lama-sewa');
  const helmEl = document.getElementById('cek-helm');
  const supirEl = document.getElementById('cek-supir');

  const formatRupiah = (angka) => `Rp ${angka.toLocaleString('id-ID')}`;

  const hitungAngkaTotal = () => {
    const hargaKendaraan = Number(kendaraanEl.value) || 0;
    const lamaSewa = Math.max(1, Number(hariEl.value) || 1);
    let total = hargaKendaraan * lamaSewa;

    if (helmEl.checked) total += Number(helmEl.value);
    if (supirEl.checked) total += Number(supirEl.value) * lamaSewa;

    return total;
  };

  const savedData = JSON.parse(localStorage.getItem('rentalData')) || {};
  if (savedData.kendaraanValue) kendaraanEl.value = savedData.kendaraanValue;
  if (savedData.lama) hariEl.value = savedData.lama;
  if (savedData.helm === 'Ya') helmEl.checked = true;
  if (savedData.supir === 'Ya') supirEl.checked = true;

  document.querySelectorAll('.btn-pesan-kartu').forEach((btn) => {
    btn.addEventListener('click', () => {
      const teks = btn.textContent.toLowerCase();
      if (teks.includes('avanza')) kendaraanEl.value = '300000';
      else if (teks.includes('brio')) kendaraanEl.value = '250000';
      else if (teks.includes('nmax')) kendaraanEl.value = '120000';
      else if (teks.includes('beat')) kendaraanEl.value = '80000';
    });
  });

  form2.addEventListener('submit', (e) => {
    e.preventDefault();

    const totalAngka = hitungAngkaTotal();
    const currentData = JSON.parse(localStorage.getItem('rentalData')) || {};
    const updatedData = {
      ...currentData,
      kendaraanValue: kendaraanEl.value,
      kendaraan: kendaraanEl.options[kendaraanEl.selectedIndex].text,
      lama: hariEl.value,
      helm: helmEl.checked ? 'Ya' : 'Tidak',
      supir: supirEl.checked ? 'Ya' : 'Tidak',
      totalBiaya: formatRupiah(totalAngka)
    };

    localStorage.setItem('rentalData', JSON.stringify(updatedData));
    window.location.href = 'syarat.html';
  });
});