---
seo:
  title: "Jasa Penetration Test: Jenis, Proses, dan Cara Memilih"
  description: "Jasa penetration test dijelaskan: jenis pengujian, prosesnya langkah demi langkah, black, grey, dan white box, isi laporan yang baik, dan cara memilih."
title: "Jasa Penetration Test: Jenis, Proses, dan Cara Memilih Penyedia"
slug: jasa-penetration-test
description: "Jasa penetration test dijelaskan: jenis pengujian, prosesnya langkah demi langkah, black, grey, dan white box, isi laporan yang baik, dan cara memilih."
date: 2026-12-16
author: arman-rizal
category: cybersecurity
service: cybersecurity
tags: [jasa penetration test, penetration test, pen test, keamanan aplikasi web, keamanan siber]
answer_summary: |
  Jasa penetration test adalah simulasi serangan yang diizinkan terhadap sistem Anda oleh spesialis keamanan, untuk menemukan celah sebelum penyerang sungguhan menemukannya. Pengujian yang baik dimulai dengan scope dan rules of engagement tertulis, memadukan pengujian manual dengan tools, dan diakhiri dengan laporan berdasarkan tingkat keparahan serta retest atas temuan yang sudah diperbaiki.
faq:
  - q: Berapa lama penetration test berlangsung?
    a: Tergantung scope. Satu aplikasi web atau API biasanya diuji dalam hitungan hari, sedangkan pengujian yang mencakup beberapa aplikasi, jaringan, dan akun cloud memakan waktu lebih lama. Pelaporan dan retest dihitung terpisah. Minta setiap penyedia memberi jadwal berdasarkan scope Anda yang sebenarnya.
  - q: Seberapa sering kami perlu melakukan penetration test?
    a: Ritme yang umum adalah sekali atau dua kali setahun untuk sistem penting, ditambah pengujian sebelum peluncuran besar, setelah perubahan signifikan, atau ketika klien atau regulator meminta laporan terbaru. Vulnerability scanning rutin menutup celah di antaranya.
  - q: Apakah penetration test akan mengganggu operasional kami?
    a: Seharusnya tidak, kalau direncanakan dengan benar. Waktu, intensitas pengujian, dan narahubung disepakati dalam rules of engagement, pengujian yang berisiko bisa dijalankan di luar jam kerja, dan pengujian bisa dilakukan di lingkungan staging yang mencerminkan production.
  - q: Apa bedanya penetration test dan vulnerability scan?
    a: Vulnerability scan sebagian besar otomatis dan mendaftar celah yang sudah dikenal. Penetration test dipimpin oleh orang yang mencoba mengeksploitasi celah dan merangkainya, untuk menunjukkan apa yang benar-benar bisa dijangkau penyerang. Sebagian besar perusahaan butuh keduanya.
  - q: Apakah penetration test diwajibkan oleh UU PDP?
    a: UU PDP tidak menyebut penetration test secara khusus, tetapi mewajibkan pengamanan yang layak untuk data pribadi. Menguji secara rutin sistem yang menyimpan data pribadi adalah cara praktis untuk menunjukkan bahwa Anda serius menjalankan kewajiban itu. Pastikan interpretasi hukumnya dengan penasihat hukum Anda.
  - q: Apakah navez memperbaiki celah yang ditemukan?
    a: Ya, kalau Anda menginginkannya. Penetration test kami mencakup laporan dan retest gratis atas temuan yang sudah diperbaiki, dan kami juga bisa memperbaiki masalahnya sendiri, bukan hanya melaporkannya.
cover: pentest-client-request-scene.svg
cover_alt: "Email dari bagian procurement klien baru meminta kuesioner keamanan yang sudah diisi, laporan penetration test dari 12 bulan terakhir, serta ringkasan perbaikan dan retest sebelum kontrak ditandatangani, paling lambat Jumat tanggal 18. Di kalender, tanggal tanda tangan kontrak dilingkari. Tim bertanya: Jumat? Memangnya kita punya?"
share_image: share-pentest-client-request-scene.png
draft: false
---

Klien besar mengirim kuesioner keamanan dan meminta laporan penetration test terbaru. Portal pelanggan baru akan segera diluncurkan. Direksi bertanya apakah perusahaan bisa menjadi korban ransomware berikutnya. Di momen-momen seperti inilah sebagian besar perusahaan menengah pertama kali mencari **jasa penetration test**, lalu mendapati bahwa penawarannya sangat beragam, dari scan otomatis murah yang diberi logo sampai pengujian manual oleh ahli selama berminggu-minggu.

Panduan ini menjelaskan apa itu penetration test, jenis-jenis utamanya, cara kerja prosesnya, isi laporan yang baik, dan cara memilih penyedia. Untuk gambaran besar tentang keamanan terkelola, mulailah dari [panduan layanan keamanan siber terkelola](/id/artikel/layanan-keamanan-siber-terkelola/) kami.

## Poin penting

- **Penetration test adalah simulasi serangan yang diizinkan** oleh orang yang berpikir seperti penyerang, bukan sekadar scan otomatis.
- **Pilih jenisnya berdasarkan apa yang perlu dilindungi:** aplikasi web dan API, aplikasi mobile, jaringan, akun cloud, atau manusia.
- **Scope dan rules of engagement tertulis harus ada lebih dulu.** Pengujian tanpa izin tertulis adalah serangan, bukan pengujian.
- **Laporan dan retest adalah produk utamanya.** Temuan diurutkan berdasarkan tingkat keparahan, lengkap dengan bukti dan perbaikan yang jelas, lalu bukti bahwa perbaikannya berhasil.
- **Tanyakan siapa yang menguji, bagaimana caranya, dan apa yang terjadi setelah laporan,** bukan hanya berapa biayanya.

## Apa itu jasa penetration test?

**Jasa penetration test adalah simulasi serangan yang diizinkan terhadap sistem Anda oleh spesialis keamanan, yang mencoba menemukan dan mengeksploitasi celah sebelum penyerang sungguhan melakukannya.** Tujuannya bukan daftar panjang masalah teoretis, melainkan bukti tentang apa yang benar-benar bisa dijangkau penyerang.

Penguji memadukan tools dengan kerja manual: mempelajari perilaku aplikasi Anda, mencoba menembus login dan kontrol akses, serta merangkai celah-celah kecil menjadi jalur serangan yang nyata. Unsur manusia inilah yang membedakan penetration test dari vulnerability scan. [Entri glosarium penetration testing](/id/artikel/glosarium/penetration-testing/) kami memberi definisi singkatnya, dan panduan utama kami menjelaskan [perbedaan vulnerability assessment dan penetration test](/id/artikel/layanan-keamanan-siber-terkelola/#apa-bedanya-vulnerability-assessment-dan-jasa-penetration-test) dalam tabel perbandingan.

## Apa saja jenis penetration test?

**Jenis utamanya adalah pengujian aplikasi web dan API, aplikasi mobile, jaringan eksternal, jaringan internal, konfigurasi cloud, dan social engineering.** Masing-masing menjawab pertanyaan yang berbeda tentang di mana Anda rentan.

| Jenis | Apa yang diuji | Pertanyaan yang dijawab | Kapan paling penting |
|---|---|---|---|
| Aplikasi web dan API | Website, portal pelanggan, panel admin, dan API di baliknya | Bisakah orang luar login sebagai orang lain, melihat data pelanggan lain, atau mengubah harga dan pesanan? | Sebelum meluncurkan portal, dan ketika klien meminta laporan |
| Aplikasi mobile | Aplikasi Android dan iOS, penyimpanan lokalnya, dan API yang dipanggilnya | Apakah aplikasi membocorkan data atau terlalu memercayai ponsel? | Aplikasi yang menangani pembayaran, kesehatan, atau data pribadi |
| Jaringan eksternal | Semua yang bisa dijangkau dari internet: server, VPN, email, dan akses jarak jauh | Apa yang bisa ditemukan dan dijangkau penyerang dari luar? | Selalu, sebagai dasar untuk sistem yang terhubung ke internet |
| Jaringan internal | Apa yang bisa dijangkau dari dalam jaringan kantor atau dari laptop yang sudah dibobol | Kalau satu perangkat terinfeksi, seberapa jauh penyerang bisa masuk? | Perusahaan dengan kantor, cabang, server, atau sistem pabrik |
| Konfigurasi cloud | Akun cloud, storage, identitas, dan pengaturan akses (misalnya AWS atau Google Cloud) | Apakah ada data yang terbuka ke publik tanpa sengaja, dan apakah hak aksesnya terlalu luas? | Perusahaan yang menjalankan sistem inti di cloud |
| Social engineering | Simulasi phishing dan pengujian lain tentang respons karyawan | Apakah ada yang akan mengeklik, membagikan password, atau menyetujui permintaan palsu? | Setelah pelatihan kesadaran keamanan, dan di tim keuangan serta HR |

Sebagian besar perusahaan memulai dari sistem yang menyimpan data pelanggan atau uang, biasanya aplikasi web atau API, lalu memperluas scope seiring waktu.

## Apa bedanya black box, grey box, dan white box?

**Bedanya ada pada seberapa banyak yang diketahui penguji sebelum mulai: tidak ada sama sekali (black box), akses seperti user biasa (grey box), atau dokumentasi dan kode lengkap (white box).**

- **Black box:** penguji hanya berbekal nama perusahaan atau URL, seperti penyerang dari luar. Realistis, tetapi waktunya habis untuk menemukan target, bukan untuk menguji lebih dalam.
- **Grey box:** penguji mendapat akun user untuk peran yang penting bagi Anda, misalnya pelanggan, staf, dan admin. Ini pilihan yang paling umum untuk aplikasi web karena menguji apa yang bisa disalahgunakan oleh user yang sudah login.
- **White box:** penguji mendapat dokumen arsitektur, konfigurasi, dan kadang source code. Cara ini menemukan masalah paling banyak per hari pengujian dan cocok untuk sistem yang kritis.

Untuk portal pelanggan, grey box biasanya memberi nilai terbaik: penyerang sungguhan sering kali bisa mendaftar sebagai pelanggan, jadi pengujian dari akun yang sudah login mencerminkan risiko yang nyata.

## Bagaimana proses penetration test, langkah demi langkah?

**Penetration test yang profesional mengikuti urutan yang jelas: tentukan scope dan izin, rencanakan, uji, laporkan, perbaiki, lalu retest.**

1. **Scope.** Sepakati apa yang termasuk dan tidak: aplikasi, API, rentang IP, akun cloud, peran user, dan lingkungan (production atau staging).
2. **Izin tertulis dan rules of engagement.** Siapa yang menyetujui pengujian, jendela waktu pengujian, teknik yang diperbolehkan, apa yang dilakukan kalau penguji menemukan sesuatu yang kritis, dan kontak darurat di kedua pihak.
3. **Reconnaissance.** Penguji memetakan target: halaman, endpoint, teknologi, layanan yang terbuka, dan peran user.
4. **Pengujian.** Pengujian manual yang didukung tools, mencakup kontrol akses, autentikasi, penanganan input, logika bisnis, dan konfigurasi. Pengujian web biasanya disusun berdasarkan OWASP Top 10 dan OWASP Application Security Verification Standard (ASVS).
5. **Eskalasi segera.** Temuan kritis, misalnya data pelanggan yang terbuka, langsung dilaporkan tanpa menunggu laporan akhir.
6. **Laporan.** Temuan diurutkan berdasarkan tingkat keparahan, lengkap dengan bukti, dampak bisnis, dan perbaikan yang jelas.
7. **Perbaikan.** Tim Anda, developer awal, atau partner pengujian memperbaiki masalahnya.
8. **Retest.** Penguji memastikan setiap perbaikan berhasil dan memperbarui laporan, sehingga Anda bisa membagikan ringkasan yang bersih kepada klien atau auditor.

Pengujian bisa dijalankan di lingkungan staging yang mencerminkan production kalau itu mengurangi risiko, asalkan perbedaannya dicatat jelas di scope.

## Apa isi laporan penetration test yang baik?

**Laporan yang baik membuat manajemen paham risikonya dalam satu menit dan membuat developer bisa memperbaiki setiap masalah tanpa menebak-nebak.** Pastikan contoh laporan memuat:

- **Ringkasan eksekutif** dalam bahasa sederhana: risiko secara keseluruhan, temuan paling serius, dan apa yang harus dikerjakan lebih dulu
- **Scope dan metode:** apa yang diuji, kapan, dari akun mana, dan apa yang tidak termasuk scope
- **Temuan yang diurutkan berdasarkan tingkat keparahan** (misalnya critical, high, medium, low), dengan metode penilaian yang diakui
- **Bukti untuk setiap temuan:** langkah reproduksi, request dan response, atau screenshot
- **Dampak bisnis:** apa yang benar-benar bisa dilakukan penyerang, sesuai konteks Anda
- **Perbaikan yang jelas dan spesifik,** bukan saran umum yang disalin dari scanner
- **Hasil retest** yang menunjukkan temuan mana yang sudah diperbaiki dan mana yang belum

Waspadai laporan yang isinya sebagian besar output scanner, mencantumkan ratusan item "informational", atau tidak menunjukkan bukti bahwa ada orang yang menguji logika bisnis Anda.

![Seperti apa satu temuan dalam laporan yang baik: manajemen melihat risikonya dalam satu menit, dan developer bisa memperbaikinya tanpa menebak-nebak. Laporan penetration test grey box untuk portal pelanggan dan API mencantumkan temuan menurut tingkat keparahan: 1 critical, 2 high, 4 medium, dan 3 low, dengan 7 dari 10 sudah diperbaiki dan dikonfirmasi saat retest, termasuk semua yang critical dan high, ditambah surat ringkasan untuk dibagikan ke klien atau auditor. Temuan F-01, critical: pelanggan mana pun bisa melihat invoice pelanggan lain. Temuan: mengganti nomor invoice di alamat portal membuka invoice pelanggan lain, karena server tidak memeriksa pemiliknya. Bukti: masuk sebagai pelanggan uji A, membuka /portal/invoices/10482, dan menerima invoice pelanggan B lengkap dengan nama, alamat, dan totalnya. Dampak bisnis: nama, alamat, dan harga semua pelanggan terbuka, padahal data pribadi ini wajib dilindungi menurut UU PDP, dan bisa menggagalkan tinjauan keamanan dari klien. Cara memperbaiki: sebelum menampilkan invoice, periksa di server bahwa invoice itu milik pelanggan yang sedang masuk, dan terapkan pemeriksaan yang sama pada penawaran dan pesanan. Status: sudah diperbaiki, diuji ulang 12 Desember. Contoh temuan untuk ilustrasi, jumlah temuan per tingkat keparahan hanya rekaan.](pentest-report-finding.svg)

## Bagaimana cara memilih penyedia jasa penetration test?

**Pilih penyedia yang menentukan scope dengan cermat, menguji secara manual, menulis laporan yang bisa langsung ditindaklanjuti tim Anda, dan tetap mendampingi sampai retest, lalu buktikan lewat contoh laporan dan referensi.** Tanyakan kepada setiap penyedia di shortlist Anda:

- [ ] Apakah scope dan rules of engagement disepakati tertulis sebelum pengujian dimulai?
- [ ] Seberapa besar porsi pengujian manual dibanding scan otomatis?
- [ ] Siapa tepatnya yang akan menguji, dan apa pengalaman serta kualifikasinya?
- [ ] Bisakah kami melihat contoh laporan yang sudah dianonimkan?
- [ ] Standar apa yang Anda ikuti, misalnya OWASP Top 10 dan ASVS untuk aplikasi web?
- [ ] Bagaimana Anda menilai tingkat keparahan, dan bagaimana temuan kritis dieskalasi selama pengujian?
- [ ] Apakah retest atas temuan yang sudah diperbaiki termasuk dalam paket, dan berlaku sampai kapan setelah laporan?
- [ ] Bisakah Anda membantu memperbaiki temuan, atau hanya melaporkannya?
- [ ] Bagaimana Anda melindungi data, kredensial, dan hasil temuan itu sendiri?
- [ ] Bisakah pengujian dilakukan di staging, dan bagaimana Anda menghindari gangguan pada production?
- [ ] Apakah Anda menyediakan surat ringkasan yang bisa kami bagikan kepada klien atau auditor?

Kualifikasi penguji layak ditanyakan, tetapi contoh laporan yang kuat dan metode yang jelas lebih banyak bercerita daripada daftar sertifikat.

## Apa yang menentukan biaya penetration test?

**Biaya terutama ditentukan oleh scope dan kedalaman: berapa banyak sistem, peran user, dan lingkungan yang diuji, serta seberapa besar porsi kerja manual.** Kami sengaja tidak mencantumkan angka, karena dua penawaran untuk "penetration test" bisa menggambarkan jumlah pekerjaan yang sangat berbeda.

Faktor yang perlu dibandingkan antarpenawaran:

- **Jumlah target:** aplikasi, API, aplikasi mobile, alamat IP, dan akun cloud
- **Ukuran dan kerumitan:** halaman, endpoint, peran user, dan alur bisnis
- **Pendekatan:** black, grey, atau white box
- **Kedalaman manual:** hari pengujian oleh ahli dibanding scan otomatis
- **Lingkungan dan waktu:** staging atau production, dan pengujian di luar jam kerja
- **Kebutuhan laporan:** ringkasan untuk manajemen, surat yang bisa dibagikan ke klien, retest
- **Bantuan perbaikan:** apakah penyedia juga memperbaiki masalahnya

Penawaran yang jauh lebih murah daripada yang lain biasanya hanya scan, bukan penetration test. Bandingkan apa yang termasuk di dalamnya, bukan hanya harganya.

![Penawaran yang jauh lebih murah daripada yang lain biasanya hanya scan, bukan penetration test. Arman Rizal, Pendiri navez.tech.](pentest-quote-card.svg)

## Apakah Anda butuh penetration test untuk UU PDP atau audit klien?

**Undang-Undang Pelindungan Data Pribadi (UU PDP) mewajibkan pengamanan yang layak untuk data pribadi tetapi tidak menyebut penetration test, sementara klien korporat dan bank sering langsung meminta laporan pengujian terbaru.** Dalam praktiknya, menguji sistem yang menyimpan data pribadi adalah salah satu cara paling jelas untuk menunjukkan bahwa Anda serius soal keamanan.

Kalau website Anda mengumpulkan data pribadi, baca [arti UU PDP untuk website perusahaan Anda](/id/artikel/uu-pdp-untuk-website-perusahaan/). Interpretasi hukum selalu perlu dipastikan dengan penasihat hukum Anda.

## Seperti apa penetration test dalam praktiknya?

**Berikut skenario umum yang kami bantu, dan cara kerja model engagement kami.**

Sebuah perusahaan hampir menandatangani kontrak dengan klien besar, bank atau perusahaan multinasional, yang mengirim kuesioner keamanan dan meminta laporan penetration test terbaru untuk portal pelanggan. Perusahaan itu belum pernah melakukannya, dan tenggatnya sudah dekat. Kami menyepakati scope, waktu, dan rules of engagement secara tertulis, lalu menguji portal, API, dan alur login untuk celah umum maupun celah logika bisnis. Temuan dilaporkan berdasarkan tingkat keparahan dengan perbaikan yang jelas, kami membantu tim memperbaikinya, lalu melakukan retest dan menyediakan surat ringkasan yang bisa dibagikan perusahaan kepada klien. Baca skenario lengkapnya: [lolos tinjauan keamanan klien sebelum tanda tangan kontrak](/id/solusi/penetration-test-website/).

Cara kerja penetration test kami:

- **Ber-scope dan berizin:** scope, waktu, dan rules of engagement disepakati tertulis lebih dulu
- **Direncanakan agar tidak mengganggu operasional,** dan dijalankan di staging bila sesuai
- **Laporan berdasarkan tingkat keparahan,** lengkap dengan bukti dan perbaikan yang jelas
- **Retest gratis atas temuan yang sudah diperbaiki**
- **Memperbaiki, bukan hanya melaporkan:** kami bisa memperbaiki temuan, dari kontrol akses dan konfigurasi sampai keamanan email

Pengujian paling efektif kalau dasar-dasarnya sudah beres: kontrol akses berbasis peran dan login multi-faktor, yang kami bangun di [ERP laboratorium kesehatan](/id/studi-kasus/erp-laboratorium-kesehatan/), menutup banyak pintu yang biasanya dimasuki penguji. Hal yang sama berlaku untuk proyek ERP pada umumnya, lihat [panduan implementasi ERP](/id/artikel/panduan-implementasi-erp/).

## Bagaimana penetration test melengkapi keamanan sehari-hari?

**Penetration test adalah potret sesaat, jadi pasangkan dengan pemantauan berkelanjutan dan scanning rutin.** Sistem berubah setiap bulan: fitur baru, user baru, pengaturan cloud baru. Pengujian hanya menunjukkan posisi Anda pada hari pengujian itu dilakukan.

Bagi banyak perusahaan menengah, ritme yang realistis adalah vulnerability scanning rutin, penetration test sekali atau dua kali setahun dan sebelum peluncuran besar, serta seseorang yang bertanggung jawab memantau peringatan. Apakah orang itu tim internal atau penyedia layanan, kami bahas dalam perbandingan [SOC terkelola vs tim keamanan internal](/id/artikel/soc-terkelola-vs-tim-keamanan-internal/).

## Apa versi singkatnya?

Jasa penetration test adalah simulasi serangan yang diizinkan untuk menunjukkan apa yang bisa dijangkau penyerang sungguhan. Pilih jenisnya berdasarkan apa yang perlu dilindungi, pastikan ada scope dan rules of engagement tertulis, nilai penyedia dari metode dan contoh laporannya, dan pastikan pekerjaannya berakhir dengan perbaikan dan retest, bukan sekadar file PDF. Pelajari lebih lanjut [layanan keamanan siber](/id/layanan/keamanan-siber/) kami.

{{< cta title="Butuh penetration test sebelum peluncuran atau audit klien?" text="Jadwalkan sesi 30 menit. Kami bantu menentukan scope pengujian, menjelaskan apa yang akan kami periksa dan bagaimana kami melaporkannya, lalu menyepakati rules of engagement secara tertulis." >}}
