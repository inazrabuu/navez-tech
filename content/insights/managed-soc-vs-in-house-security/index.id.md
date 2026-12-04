---
seo:
  title: "SOC terkelola vs tim keamanan internal: biaya dan cakupan"
  description: "SOC as a service atau tim keamanan siber internal? Hitungan staf monitoring 24/7, faktor biaya SOC, cakupan, kebutuhan SOC, dan cara memilih provider."
title: "Managed SOC vs tim keamanan internal: biaya dan cakupan"
slug: soc-terkelola-vs-tim-keamanan-internal
description: "SOC as a service atau tim keamanan siber internal? Hitungan staf monitoring 24/7, faktor biaya SOC, cakupan, kebutuhan SOC, dan cara memilih provider."
date: 2026-12-11
author: arman-rizal
category: cybersecurity
service: cybersecurity
tags: [soc as a service, managed soc, mdr, security operations center, tim keamanan siber internal]
answer_summary: |
  Bagi sebagian besar perusahaan menengah, managed SOC (SOC as a service atau MDR) adalah cara paling realistis untuk mendapat monitoring keamanan 24/7, karena menjalankan shift sepanjang waktu secara internal butuh beberapa analyst plus tools. SOC internal cocok untuk perusahaan besar berisiko tinggi. Model hybrid, dengan penanggung jawab internal dan SOC eksternal, cocok untuk kebanyakan perusahaan yang sedang tumbuh.
faq:
  - q: Apa itu SOC as a service?
    a: SOC as a service adalah security operations center yang dijalankan provider eksternal. Provider mengumpulkan log dan alert dari sistem Anda, memantaunya sepanjang waktu, menyelidiki aktivitas mencurigakan, lalu memberi tahu Anda atau langsung bertindak ketika ada masalah. Anda membayar biaya berkala, bukan merekrut dan membekali tim sendiri.
  - q: Apa bedanya SOC, MDR, dan SIEM?
    a: SIEM adalah software yang mengumpulkan dan mengkorelasikan log. SOC adalah tim dan proses yang memakai tools seperti SIEM untuk memantau dan merespons. MDR (managed detection and response) adalah layanan terkelola yang menggabungkan deteksi dengan respons aktif, sering kali berbasis EDR di perangkat Anda. Banyak provider menjual campuran ketiganya.
  - q: Apakah kami butuh monitoring keamanan 24/7?
    a: Anda butuh jika serangan di luar jam kantor bisa sangat merugikan, misalnya jika Anda menyimpan data pribadi yang sensitif, menjalankan pembayaran online atau portal pelanggan, atau menghadapi audit dari klien dan regulator. Jika dasar-dasarnya (MFA, backup, patching) belum beres, bereskan dulu, karena monitoring tidak bisa menggantikannya.
  - q: Apa yang dibutuhkan provider SOC dari kami?
    a: Akses ke log dari sistem utama, daftar aset dan user yang terkini, kontak yang berwenang mengambil keputusan, jalur eskalasi yang disepakati berdasarkan tingkat keparahan, dan incident response plan. Tanpa semua itu, SOC yang bagus pun hanya melihat sedikit dan tidak bisa bertindak cepat.
  - q: Bagaimana cara mengukur apakah SOC bekerja dengan baik?
    a: Pantau mean time to detect (MTTD), mean time to respond (MTTR), volume alert, tingkat false positive, dan seberapa banyak sistem Anda yang benar-benar mengirim log. Minta angka ini di laporan bulanan dan tinjau bersama provider setiap kuartal.
  - q: Apakah UU PDP mewajibkan SOC?
    a: "Undang-Undang Pelindungan Data Pribadi (UU PDP) tidak menyebut SOC, tetapi mewajibkan langkah keamanan yang memadai dan pemberitahuan kebocoran data tepat waktu. Anda tidak bisa memberi tahu tepat waktu tentang kebocoran yang tidak pernah terdeteksi, jadi monitoring dan logging mendukung kepatuhan Anda. Pastikan interpretasi hukumnya dengan penasihat hukum Anda."
share_image: share-soc-168-hours.png
draft: false
---

Cepat atau lambat, setiap perusahaan yang sedang tumbuh menanyakan hal yang sama: siapa yang mengawasi sistem kami jam 3 pagi? Penyerang tidak bekerja di jam kantor, dan banyak insiden dimulai di akhir pekan atau hari libur nasional. Jawaban yang umum ada tiga: membangun tim keamanan siber internal, membeli **SOC as a service** dari provider, atau menggabungkan keduanya. Artikel ini membandingkan pilihan tersebut dari sisi cakupan waktu, kebutuhan staf, faktor biaya SOC, dan kendali, supaya Anda bisa memilih dengan jernih. Untuk gambaran besar layanan keamanan terkelola, mulailah dari [panduan layanan keamanan siber terkelola](/id/artikel/layanan-keamanan-siber-terkelola/) kami.

Satu hal perlu disampaikan di awal: navez tidak menjalankan security operations center 24/7. Kami membantu perusahaan memutuskan apakah mereka butuh SOC, menyiapkan diri, memilih provider, dan bekerja bersama provider tersebut, lalu mengisi celahnya dengan security retainer kami. Karena itu perbandingan ini tidak sedang menjual produk apa pun.

## Poin penting

- **Monitoring keamanan 24/7 pada dasarnya soal staf.** Satu minggu ada 168 jam, jadi monitoring sepanjang waktu butuh beberapa analyst, bukan satu orang.
- **Managed SOC adalah jalan paling realistis menuju 24/7 bagi sebagian besar perusahaan menengah,** karena provider membagi staf dan tools ke banyak klien.
- **SOC internal memberi kendali dan pemahaman bisnis paling besar,** tetapi biasanya hanya perusahaan besar berisiko tinggi yang bisa membenarkan biayanya.
- **SOC hanya melihat apa yang Anda berikan.** Log, daftar aset, kontak, dan incident response plan sama pentingnya dengan provider yang Anda pilih.
- **Bereskan dasar-dasarnya dulu.** Monitoring tidak bisa menutupi MFA yang belum aktif, backup yang tidak pernah diuji, atau sistem yang tidak di-patch.

## Apa itu SOC?

**Security operations center (SOC) adalah tim, proses, dan tools yang memantau sistem Anda dari serangan dan merespons ketika ada aktivitas mencurigakan.** SOC adalah sebuah fungsi, tidak harus berupa ruangan penuh layar monitor.

SOC biasanya mengumpulkan log dan alert dari server, akun cloud, email, firewall, dan laptop, mengkorelasikannya di platform SIEM (security information and event management), lalu analyst memilah apa yang masuk. Ancaman nyata diselidiki dan dieskalasi, kemudian SOC langsung membatasinya atau memberi tahu tim Anda dengan jelas apa yang harus dilakukan.

## Apa itu SOC as a service, managed SOC, atau MDR?

**SOC as a service (disebut juga managed SOC) adalah SOC yang dijalankan provider eksternal untuk beberapa klien sekaligus. MDR (managed detection and response) adalah layanan serupa yang berfokus pada mendeteksi dan secara aktif menghentikan serangan, biasanya dengan agent EDR (endpoint detection and response) di perangkat Anda.**

Istilah-istilah ini saling tumpang tindih dan provider memakainya dengan longgar. Dalam praktiknya, periksa tiga hal ini, bukan namanya:

- **Apa yang dipantau:** hanya endpoint, atau juga log cloud, email, identitas, dan jaringan?
- **Siapa yang bertindak:** apakah provider mengisolasi laptop atau menonaktifkan akun, atau hanya mengirim alert ke Anda?
- **Kapan:** jam kerja, jam diperpanjang, atau benar-benar 24/7, termasuk hari libur?

## Bagaimana perbandingan managed SOC, SOC internal, dan hybrid?

**Managed SOC unggul dalam cakupan waktu, kecepatan memulai, dan keluasan keahlian. SOC internal unggul dalam kendali dan pemahaman bisnis. Model hybrid memberi keseimbangan terbaik bagi sebagian besar perusahaan menengah.**

| | SOC internal | Managed SOC / MDR | Hybrid |
|---|---|---|---|
| Cakupan waktu | Jam kantor, kecuali Anda menyiapkan shift penuh | 24/7 sesuai kontrak, termasuk hari libur | Provider menangani 24/7, tim internal menangani jam kantor dan keputusan |
| Kebutuhan staf | Anda merekrut, melatih, dan mempertahankan setiap analyst serta seorang lead | Analyst milik provider, dibagi ke banyak klien | Satu penanggung jawab internal (atau tim kecil) ditambah provider |
| Waktu untuk mulai | Sering berbulan-bulan untuk merekrut, membeli tools, dan menyetel | Hitungan minggu, setelah log terhubung | Hitungan minggu untuk provider, lebih lama untuk peran internal |
| Keluasan keahlian | Terbatas pada orang yang bisa Anda rekrut | Luas, dari melihat serangan di banyak klien | Luas, ditambah konteks internal |
| Pemahaman tentang bisnis Anda | Mendalam | Dangkal di awal, bertambah seiring waktu | Mendalam, lewat penanggung jawab internal |
| Tools | Anda membeli, menjalankan, dan merawat SIEM, EDR, dan threat intelligence | Biasanya sudah termasuk atau dibundel | Sebagian besar milik provider, sebagian milik Anda |
| Profil biaya | Biaya tetap tinggi: gaji, tools, pelatihan, pergantian karyawan | Biaya berkala yang naik sesuai jumlah user, perangkat, dan volume log | Biaya internal tetap yang lebih kecil ditambah biaya layanan |
| Kendali | Kendali penuh atas prioritas dan respons | Ditentukan oleh kontrak dan SLA | Dibagi, butuh pembagian tanggung jawab yang jelas |
| Risiko utama | Bergantung pada orang kunci, kelelahan di shift malam, sulit merekrut | Alert yang generik, eskalasi lambat, hak bertindak terbatas | Kepemilikan tidak jelas ketika insiden melewati batas tanggung jawab |
| Paling cocok untuk | Perusahaan besar dengan risiko, anggaran, dan pemimpin keamanan | Perusahaan menengah tanpa staf keamanan | Sebagian besar perusahaan yang sedang tumbuh dan punya kapasitas IT |

![Pukul 3 pagi di hari Sabtu: alert yang sama, ditangani dengan tiga cara. Pukul 03.07 ada login admin ke email cloud Anda dari negara yang tidak dikenal, lalu muncul aturan forwarding di mailbox tim keuangan. Tim internal yang hanya bekerja di jam kantor: alert masuk ke antrean yang tidak dipantau siapa pun, penyerang terus membaca email keuangan sepanjang akhir pekan, dan baru ada yang melihatnya Senin pukul 08.00. Managed SOC yang berjaga 24/7 sesuai kontrak: analyst memeriksa alert pukul 03.09, menonaktifkan akun sebagai tindakan yang sudah disepakati pukul 03.15, dan menelepon kontak Anda pukul 03.20. Hybrid, SOC di malam hari dan penanggung jawab internal di siang hari: SOC menahan serangan pukul 03.09, penanggung jawab internal meninjaunya dengan konteks bisnis pukul 08.00, dan hari Senin tim keuangan diperingatkan serta MFA diperketat. Contoh linimasa untuk ilustrasi, waktu respons sebenarnya tergantung kontrak Anda.](soc-3am-saturday.svg)

## Berapa orang yang dibutuhkan SOC 24/7?

**Cakupan tanpa henti umumnya butuh lima analyst atau lebih ditambah seorang lead, belum termasuk tools.** Hitungannya sederhana dan biasanya mengejutkan.

Satu minggu ada 168 jam. Satu analyst bekerja kira-kira 40 jam per minggu. Dari pembagian itu, Anda butuh sedikit di atas empat orang hanya untuk mengisi setiap kursi satu kali, tanpa ada yang cuti. Setelah memperhitungkan cuti tahunan, hari libur nasional, sakit, pelatihan, dan sesekali karyawan yang resign, angkanya umumnya naik menjadi lima orang atau lebih untuk satu kursi sepanjang waktu. Dan satu kursi berarti satu orang sendirian di malam hari, yang oleh banyak tim dianggap terlalu tipis untuk menangani insiden serius.

![Siapa yang memantau sistem Anda pukul 3 pagi? Satu minggu ada 168 jam. Jam kantor, Senin sampai Jumat pukul 08.00 sampai 17.00, hanya mencakup 45 jam, sehingga 123 jam tidak dipantau siapa pun, misalnya saat ada login admin mencurigakan hari Sabtu pukul 03.00. 168 jam dibagi 40 jam kerja satu analyst berarti lebih dari 4 orang hanya untuk mengisi satu kursi satu kali. Tambahkan cuti, hari libur nasional, sakit, pelatihan, dan karyawan yang resign, maka dibutuhkan 5 analyst atau lebih ditambah seorang lead, belum termasuk tools. Managed SOC membagi orang dan tools itu ke banyak klien, karena itu biasanya menjadi cara yang realistis bagi perusahaan menengah untuk mendapat cakupan 24/7.](soc-168-hours.svg)

Selain analyst, SOC internal biasanya juga butuh:

- **Seorang lead atau manajer** untuk menentukan prioritas, menyetel deteksi, dan memegang eskalasi
- **Tools:** SIEM, EDR di perangkat, dan sering kali penyimpanan log yang terus bertambah sesuai volume data
- **Threat intelligence** untuk mengetahui apa yang sedang dilakukan penyerang saat ini
- **Pelatihan dan sertifikasi** supaya keahlian tim mengikuti teknik serangan baru
- **Waktu engineering** untuk menghubungkan sistem baru dan mengurangi alert yang berisik

Inilah faktor biaya SOC yang sebenarnya, berapa pun tingkat gaji di pasar lokal. Managed SOC membagi biaya yang sama ke banyak klien, karena itu biasanya lebih murah per perusahaan untuk cakupan sepanjang waktu. Biaya layanannya sendiri ditentukan oleh jumlah user dan perangkat, volume log, sumber log yang dipantau, dan apakah provider ikut merespons atau hanya mengirim alert. Kami tidak mencantumkan angka di sini karena variasinya terlalu besar tergantung cakupan. Minta setiap provider menghitung harga untuk cakupan yang sama supaya Anda bisa membandingkan.

## Apa yang dibutuhkan SOC dari Anda?

**SOC hanya bisa mendeteksi apa yang bisa dilihatnya, dan hanya bisa bertindak secepat yang dimungkinkan pihak Anda.** Sebelum SOC apa pun mulai bekerja, baik internal maupun terkelola, pastikan Anda sudah punya:

- [ ] Log dari sistem utama: identitas (login email dan SSO), akun cloud, server, firewall, endpoint, dan aplikasi penting seperti ERP Anda
- [ ] Daftar aset yang terkini: sistem, akun cloud, domain, dan lokasi penyimpanan data pribadi
- [ ] Daftar user dengan akun admin yang ditandai jelas, dan akun karyawan yang sudah keluar dihapus
- [ ] Kontak yang berwenang mengambil keputusan dan bisa dihubungi di luar jam kantor
- [ ] Jalur eskalasi yang disepakati berdasarkan tingkat keparahan: siapa yang dihubungi, seberapa cepat, dan dengan urutan apa
- [ ] Tindakan yang sudah disepakati boleh dilakukan SOC sendiri, misalnya menonaktifkan akun atau mengisolasi laptop
- [ ] Incident response plan yang sudah dilatih minimal sekali lewat tabletop exercise
- [ ] Backup yang teruji, supaya upaya pembatasan insiden tidak gagal karena proses restore yang bermasalah

Persiapan inilah yang sering membuat perusahaan butuh bantuan, dan ini pekerjaan yang dilakukan navez: pemetaan aset dan data, penyiapan logging, penyusunan incident response plan, dan kesiapan UU PDP. Jika Anda menjalankan AI agent, masukkan juga tindakan dan pemanggilan tools oleh agent ke dalam sumber log, karena agent menambah hal baru yang perlu dipantau. Baca [agentic AI untuk bisnis](/id/artikel/agentic-ai-untuk-bisnis/) untuk melihat cara kami menjaga AI agent tetap aman.

## Bagaimana cara menilai provider SOC?

**Ajukan pertanyaan konkret soal respons, cakupan, dan berakhirnya kontrak, lalu pastikan jawabannya tertulis di kontrak.** Pakai pertanyaan ini untuk setiap provider di shortlist Anda:

- **Waktu respons:** berapa SLA untuk menerima dan merespons berdasarkan tingkat keparahan, dan apakah dihitung sejak deteksi atau sejak alert muncul?
- **Apa yang dianggap insiden:** bagaimana mereka memutuskan apa yang dieskalasi, dan apakah Anda bisa menyesuaikannya?
- **Siapa yang bertindak jam 3 pagi:** apakah analyst mereka langsung membatasi ancaman, atau menelepon Anda lalu menunggu?
- **Cakupan:** sumber log dan sistem apa saja yang termasuk, dan apa yang dikenakan biaya tambahan?
- **Pelaporan:** apa isi laporan bulanan, dan apakah mudah dibaca manajemen?
- **Lokasi data:** di mana log Anda disimpan dan diproses, dan berapa lama? Ini penting untuk UU PDP.
- **Akses:** akses apa yang mereka butuhkan ke sistem Anda, dan bagaimana akses itu dilindungi?
- **Berakhirnya kontrak:** apakah log, aturan deteksi, dan dokumentasi dikembalikan ke Anda jika Anda berhenti?

Waspadai provider yang menjual lisensi tools lalu menyebutnya SOC, atau yang tidak bisa menunjukkan contoh laporan insiden.

## Metrik apa yang menunjukkan SOC bekerja dengan baik?

**Ukur kecepatan, tingkat kebisingan alert, dan cakupan, lalu tinjau setiap kuartal.**

| Metrik | Apa yang ditunjukkan | Yang perlu diperhatikan |
|---|---|---|
| MTTD (mean time to detect) | Berapa lama serangan berjalan sebelum ada yang menyadarinya | Makin pendek dari waktu ke waktu, dilaporkan per tingkat keparahan |
| MTTR (mean time to respond) | Berapa lama dari deteksi sampai ancaman dibatasi | Sesuai SLA di kontrak, dengan contoh nyata |
| Volume alert | Seberapa banyak kebisingan yang sampai ke analyst dan tim Anda | Stabil atau menurun seiring deteksi disetel |
| Tingkat false positive | Porsi alert yang ternyata tidak berbahaya | Menurun, supaya ancaman nyata tidak tenggelam |
| Cakupan sumber log | Seberapa banyak sistem Anda yang benar-benar mengirim log | Mendekati daftar aset lengkap, dengan celah yang disebutkan |
| Eskalasi ke tim Anda | Seberapa sering tim Anda dilibatkan | Sedikit, jelas, dan bisa langsung ditindaklanjuti |

## Kapan Anda belum butuh SOC?

**Jika dasar-dasarnya belum beres, SOC sebagian besar hanya akan menyaksikan masalah yang sebenarnya bisa dicegah.** Dahulukan hal berikut:

- MFA untuk email, cloud, dan akun admin
- Backup yang teruji dan terlindungi
- Patching dan hardening untuk sistem yang terhubung ke internet
- Keamanan email (SPF, DKIM, DMARC)
- Penetration test untuk semua yang terhubung ke internet, dengan perbaikan yang diuji ulang (lihat [penetration testing](/id/artikel/glosarium/penetration-testing/) dan [solusi penetration test website](/id/solusi/penetration-test-website/) kami)

[Panduan layanan keamanan siber terkelola](/id/artikel/layanan-keamanan-siber-terkelola/) kami menjelaskan urutan prioritas lengkapnya. Perusahaan kecil dengan sedikit data sensitif juga bisa cukup terlindungi untuk sementara dengan monitoring di jam kerja untuk sistem terpentingnya, ditambah security retainer: pemantauan berkelanjutan atas postur keamanan Anda (bukan penanganan alert sepanjang waktu), tinjauan per kuartal, dan bantuan on-call ketika ada yang terlihat janggal. Itulah yang ditawarkan navez. Ketika risikonya sudah sepadan dengan 24/7, Anda bisa menambahkan managed SOC di atas fondasi yang kokoh.

## Bagaimana UU PDP memengaruhi keputusan ini?

**Undang-Undang Pelindungan Data Pribadi (UU PDP) mewajibkan keamanan yang memadai dan pemberitahuan kebocoran data tepat waktu, dan keduanya bergantung pada kemampuan Anda mengetahui apa yang terjadi di sistem Anda.** UU PDP tidak mewajibkan SOC secara spesifik, tetapi logging, monitoring, dan rencana respons kebocoran data sulit dijalankan tanpanya. Periksa di mana provider menyimpan log Anda, karena log bisa berisi data pribadi, dan pastikan interpretasi hukumnya dengan penasihat hukum Anda. Baca [apa arti UU PDP untuk website perusahaan Anda](/id/artikel/uu-pdp-untuk-website-perusahaan/) dan [solusi kesiapan UU PDP](/id/solusi/kesiapan-uu-pdp/) kami.

## Seperti apa penerapannya dalam praktik?

**Keamanan yang bisa diandalkan SOC dimulai dari cara sistem dibangun.**

**Sebuah laboratorium kesehatan.** Ketika kami mengimplementasikan satu sistem dari pendaftaran sampai hasil untuk sebuah laboratorium kesehatan independen, kami menyiapkan akses berbasis peran dengan login multi-faktor untuk administrator, enkripsi saat data dikirim dan disimpan, backup off-site yang teruji, dan audit log tentang siapa yang melihat atau mengubah setiap catatan pasien. Penetration test dijalankan sebelum go-live dengan setiap temuan diperbaiki dan diuji ulang, dan persiapan UU PDP dilakukan bersama penasihat hukum laboratorium. Audit log seperti itulah sumber yang perlu dilihat sebuah SOC. Baca [studi kasus laboratorium kesehatan](/id/studi-kasus/erp-laboratorium-kesehatan/).

**Website kami sendiri.** Kami menerapkan disiplin yang sama untuk diri sendiri: security header yang ketat, [kebijakan responsible disclosure](/security/) yang dipublikasikan beserta file `security.txt`, dan area admin yang dilindungi lapisan login tambahan.

## Apa ringkasannya?

SOC internal memberi kendali penuh, tetapi butuh beberapa analyst, seorang lead, dan rangkaian tools lengkap untuk mencakup 168 jam per minggu. SOC as a service membawa sebagian besar perusahaan menengah ke cakupan 24/7 dengan lebih cepat dan lebih terjangkau, asalkan Anda menyediakan log, kontak, dan rencana. Model hybrid, dengan penanggung jawab internal dan SOC eksternal, paling cocok untuk kebanyakan perusahaan. Bereskan dasar-dasarnya dulu, baru memilih. Pelajari lebih lanjut tentang [layanan keamanan siber](/id/layanan/keamanan-siber/) kami.

{{< cta title="Belum yakin apakah Anda sudah butuh SOC?" text="Jadwalkan sesi 30 menit. Kami akan melihat sistem dan risiko Anda, memberi tahu dengan jujur apakah monitoring keamanan 24/7 sudah sepadan sekarang, dan membantu Anda bersiap serta memilih provider jika memang sudah waktunya." >}}
