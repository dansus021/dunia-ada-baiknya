# Dunia Ada Baiknya

Pi menjalankan tiga layanan systemd. Waktu sinkronisasi memakai menit ke-11 setiap jam, termasuk saat komputer pengelola mati.

- `dab-web` menyajikan file statis dari direktori site pada loopback port 8157. Tunnel khusus situs menghubungkan domain dan www ke layanan ini.
- `dab-update.timer` memanggil `update.py`. Hanya entri dari feed channel yang URL publiknya cocok dengan /shorts/ yang ditambahkan. Daftar awal di app.js tetap dipakai. Feed YouTube berisi unggahan terbaru saja. Sinkronisasi tidak menghapus video lama otomatis.
- RSS ANTARA, NASA, dan Good News Network diseleksi di Pi. Worker dab-curator menjalankan Workers AI dengan binding AI. Kunci Pi disimpan di private/ai.key di luar situs. Worker hanya memerlukan secret AUTH_HASH berisi digest SHA-256 dari token tanpa baris baru. Binding PUBLIC merujuk ke KV dab-public-feed.
- Batas lokal 48 percobaan AI dan 10 artikel baru per hari UTC. Maksimal 4 kandidat per putaran. Input satu berita, keluaran maksimal 290 token. Kuota Cloudflare dibagi dengan penggunaan lain dalam akun. Tidak perlu menaikkan paket saat kuota habis.
- Hasil sukses ditulis secara atomik ke site/feed.json dan disalin ke KV untuk GitHub Pages. Jika sumber gagal, data lama tetap tersedia. Kabar Pilihan adalah pilihan editorial, Kabar Terbaru diurutkan otomatis. Ringkasan AI tetap memerlukan pemeriksaan berkala.

## Pemeliharaan

Jalankan dari direktori deployment di Pi. Direktori private, state dan site berada di luar checkout Git. Jangan commit direktori itu atau isi kuncinya.

```sh
systemctl list-timers dab-update.timer
sudo journalctl -u dab-update -n 30 --no-pager
systemctl is-active dab-web dab-tunnel dab-update.timer
curl -fsS http://127.0.0.1:8157/feed.json
```

Untuk koreksi, edit state/corrections.json sebagai objek JSON dengan URL sumber sebagai kunci dan nilai berupa objek yang berisi title, text, topic atau hide bernilai true. Koreksi diterapkan pada putaran berikutnya. Jalankan `sudo systemctl start dab-update` untuk memperbarui segera. Hindari mengedit state/sync.json ketika layanan berjalan.

File deploy ada di ops. install.sh mengasumsikan tunnel, binary cloudflared, kredensial, kode dan direktori sudah tersedia. Perubahan di GitHub Pages tidak mengganti kode Pi atau Worker secara otomatis.
