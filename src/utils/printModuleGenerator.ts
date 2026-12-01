import type { StudyGuide, SubjectId, SubjectMeta } from '../types.ts';

/**
 * High-Precision Print Module Generator for Bimbingan Belajar MauPintar
 * Generates an official, publication-grade, self-contained printable document
 * Strictly laid out to MAXIMUM 2 PAGES PER SUBJECT (A4 Portrait).
 * Total for 10 subjects = 20 pages.
 */

// Helper to escape HTML safely
function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Subject-specific high-yield SAS 30-Question Integration & Cheat-Sheet Tables
 * Each subject has 2 structured tables:
 * - Table 1 (Page 1): Pemetaan Konsep & Definisi Baku Soal SAS No. 1–15 (Bab 1 & Bab 2)
 * - Table 2 (Page 2): Kaidah, Rumus, dan Trik Cepat Menjawab Soal SAS No. 16–30 (Bab 3 & Bab 4)
 */
export const SUBJECT_SAS_MAPPING: Record<
  SubjectId,
  {
    curriculumCode: string;
    targetCompetency: string;
    page1TableTitle: string;
    page1Headers: [string, string, string];
    page1Rows: Array<[string, string, string]>;
    page2TableTitle: string;
    page2Headers: [string, string, string];
    page2Rows: Array<[string, string, string]>;
    essentialMnemonics: string[];
    officialBookSource: string;
  }
> = {
  'bahasa-indonesia': {
    curriculumCode: 'BI-K2-SAS1',
    targetCompetency: 'Elemen Menyimak, Membaca-Memirsa, dan Menulis (Fase A - Kelas 2 SD)',
    page1TableTitle: 'Tabel Pemetaan Konsep Baku Soal SAS No. 1–15 (Bab 1 & Bab 2)',
    page1Headers: ['No. Soal SAS', 'Materi & Konsep Baku', 'Kaidah / Ciri Penting Menurut Kemendikbud & KBBI'],
    page1Rows: [
      ['Soal 1–4', 'Mimik Wajah & Mengenal Perasaan', 'Senang: senyum melengkung & mata berbinar. Malu: menunduk & pipi memerah. Terkejut: mata membelalak & mulut terbuka bulat.'],
      ['Soal 2', 'Teks "Mimi Marah" & Mengalah (KBBI)', 'Mengaku kalah atau sengaja tidak mempertahankan keinginan agar tidak bertengkar demi kerukunan bersama.'],
      ['Soal 5', 'Karya Sastra Puisi Anak', 'Karangan tersusun atas bait-bait indah berirama, dibaca dengan intonasi dan mimik yang sesuai isi puisi.'],
      ['Soal 6–8', 'EYD V: Huruf Kapital & Tanda Baca', 'Kapital untuk awal kalimat, nama diri orang (Wulan), hari (Senin), dan kota (Sidoarjo). Tanda koma (,) sebelum kata "dan" pada perincian > 2 benda.'],
      ['Soal 9–10', 'Teks "Kacamata Kadek" & Jarak Baca', 'Taati saran dokter memakai kacamata; duduk tegak, cahaya cukup terang, jarak buku ke mata minimal 30 cm.'],
      ['Soal 11–12', 'Aturan 20-20-20 & Pengertian Gawai', 'Tiap 20 menit menatap gawai, istirahatkan mata melihat objek 20 kaki (6 meter) selama 20 detik. Gawai = peranti elektronik praktis (ponsel, laptop, tablet).'],
      ['Soal 13', 'Membaca Grafik Batang Tegak', 'Tinggi batang = jumlah data. Selisih = data tertinggi dikurangi data terendah (Jeruk 12 - Pisang 5 = 7 siswa).'],
      ['Soal 14–15', 'Analisis Pola Kalimat S-P-O-K', 'Subjek (Pelaku: Wulan), Predikat (Kata kerja: memakan), Objek (Sasaran: pepaya manis), Keterangan Tempat (di teras), Waktu (pada pagi hari).'],
    ],
    page2TableTitle: 'Tabel Kaidah Menjawab Cepat Soal SAS No. 16–30 (Bab 3 & Bab 4)',
    page2Headers: ['No. Soal SAS', 'Topik Kaidah & Tata Bahasa', 'Pola Pikir Cepat & Jawaban Tuntas'],
    page2Rows: [
      ['Soal 16–18', 'Keselamatan Jalan Raya (Trotoar & 4T)', 'Pejalan kaki wajib di trotoar. Menyeberang di zebra cross dengan aturan 4T: (1) Tunggu, (2) Tengok kanan, (3) Tengok kiri, (4) Tengok kanan lagi.'],
      ['Soal 19–20', 'Lampu Lalu Lintas & Kalimat Larangan', 'Lampu kendaraan merah = kendaraan berhenti total, pejalan kaki aman melangkah. Kalimat larangan diawali "Jangan" / "Dilarang" diakhiri tanda seru (!).'],
      ['Soal 21–23', 'Kata Depan "di" vs Awalan "di-"', 'Dipisah jika penunjuk tempat (di lemari, di sekolah, di teras). Digabung jika kata kerja pasif (disimpan, dimakan, dibantu, dipilin).'],
      ['Soal 24–25', 'Silsilah Keluarga Inti & Besar', 'Keluarga inti: ayah, ibu, anak (anak tertua = sulung, anak termuda = bungsu). Keluarga besar: keluarga inti + kakek, nenek, paman, bibi.'],
      ['Soal 26–27', 'Teks "Noken Kebanggaan Kami"', 'Alex memakai noken kuning buatan mendiang neneknya. Tas rajut Papua dari serat kulit kayu pohon genemo, dipilin tangan, disangkutkan di kepala/dahi.'],
      ['Soal 28', 'Membaca Tabel Jadwal Piket', 'Temukan pertemuan baris mendatar (nama anggota keluarga) dan kolom tegak (hari/tugas) untuk menemukan tugas yang tepat.'],
      ['Soal 29', 'Mengubah Kalimat Aktif ke Pasif', 'Tukar posisi Objek ke depan menjadi Subjek. Predikat "me-" diubah menjadi "di-". Contoh: Mama memilin serat -> Serat dipilin oleh Mama.'],
      ['Soal 30', 'Membedakan Fakta dan Opini', 'Fakta = kenyataan terbukti nyata ("Noken dibuat dari kulit kayu"). Opini = pendapat subyektif pribadi ("Menurut Alex noken itu sangat bagus").'],
    ],
    essentialMnemonics: [
      'TRIK KATA "DI": Jika bisa diganti dengan "ke" atau "dari" (di sekolah -> ke sekolah), tulis DIPISAH! Jika kata kerja (dipakai), tulis DIGABUNG!',
      'TRIK SPOK: Subjek = Siapa? Predikat = Melakukan apa? Objek = Benda apa yang dikenai tindakan? Keterangan = Di mana / Kapan?',
      'TRIK MENYEBERANG: Hafalkan 4T (Tunggu - Kanan - Kiri - Kanan Lagi). Jangan menyeberang sebelum kendaraan berhenti total!',
    ],
    officialBookSource: 'Buku Siswa Bahasa Indonesia "Keluargaku Unik" Kelas 2 SD (Kemendikbudristek RI) & Pedoman EYD V Badan Bahasa.',
  },

  'bahasa-jawa': {
    curriculumCode: 'BJ-K2-MULOK',
    targetCompetency: 'Muatan Lokal Basa Jawa Jawa Timur & Sidoarjo (Fase A - Kelas 2 SD)',
    page1TableTitle: 'Tabel Swara Jejeg vs Miring & Alam Semesta (Wulangan 1 & 2)',
    page1Headers: ['No. Soal SAS', 'Materi & Swara Basa Jawa', 'Tuladha Tembung & Paugeran Pangucapan Tantri Basa'],
    page1Rows: [
      ['Soal 1–3', 'Alam Semesta (Srengenge & Banyu)', 'Srengenge menehi panas lan cahya ing wayah awan. Banyu kanggo ngombe, adus, lan nyirami tanduran supados subur.'],
      ['Soal 4–6', 'Swara "a" Jejeg vs "a" Miring', 'Swara "a" jejeg diwaca /ɔ/ (mirib o): sapa, apa, desa, sega, mara. Swara "a" miring diwaca /a/ rata: bapak, anak, jaran, pasar.'],
      ['Soal 7–9', 'Swara "i" Jejeg vs "i" Miring', 'Swara "i" jejeg cetha [i]: pari, wesi, pipi, siji, bali. Swara "i" miring rada mengo [ɪ/e]: piring, lading, adik, gadhung.'],
      ['Soal 10–12', 'Swara "u" Jejeg vs "u" Miring', 'Swara "u" jejeg cetha [u]: udan, guru, biru, sapu. Swara "u" miring rada mengo [ʊ]: watuk, sarung, kapuk, wisuh.'],
      ['Soal 13–14', 'Swara "e" Jejeg / Taling vs Pepet', 'Swara "e" jejeg / taling [e]: sate, lele, jahe, kowe. Swara "e" pepet [ə]: pelem, sega, wareg. Swara "e" miring [ɛ]: bebek, mepek.'],
      ['Soal 15', 'Swara "o" Jejeg vs "o" Miring', 'Swara "o" jejeg [o]: soto, loro, toko, kono. Swara "o" miring [ɔ]: kodhok, terong, dhondhong, adoh.'],
    ],
    page2TableTitle: 'Tabel Dolanan Tradhisional, Basa Krama & Ukara J-W-L-K (Wulangan 2–4)',
    page2Headers: ['No. Soal SAS', 'Topik Kaidah & Unggah-Ungguh', 'Kunci Wangsulan & Tuladha Basa Krama Alus'],
    page2Rows: [
      ['Soal 16–18', 'Dolanan Tradhisional & Pirantine', 'Dhakon: papan kayu bolong + wiji kewuk (latih etungan). Egrang: pring dawa mawa pancadan (latih keseimbangan).'],
      ['Soal 19–20', 'Dolanan mawa Tembang & Regu', 'Tembang dolanan: Jamuran lan Cublak-cublak Suweng. Dolanan beregu ing lapangan: Gobag Sodor lan Bentengan.'],
      ['Soal 21', 'Aran Anak Kewan (Sato Kewan)', 'Sapi -> Pedhet. Wedhus -> Cempe. Pitik -> Kuthuk. Bebek -> Meri. Jaran -> Belo. Asu -> Kirik. Gajah -> Bledug.'],
      ['Soal 22–25', 'Unggah-Ungguh Basa Krama Alus', 'Mangan -> Dhahar. Turu -> Sare. Ngombe -> Ngunjuk. Lunga -> Tindak. Mulih -> Kondur. Lara -> Gerah. Tuku -> Mundhut.'],
      ['Soal 26–27', 'Basa Krama Tumrap Wong Tuwa', 'Nalika matur marang bapak, ibu, utawa guru kudu nggunakake Basa Krama Alus minangka tandha pakurmatan.'],
      ['Soal 28', 'Jinis Dongeng: Fabel', 'Dongeng kang paragane sato kewan nanging bisa tata guneman lan nduweni watek kaya manungsa (tuladha: Kancil lan Baya).'],
      ['Soal 29–30', 'Unsur Ukara J-W-L-K & Amanat', 'Jejer (Pelaku/S), Wasesa (Pagawean/P), Lesan (O), Katrangan (K). Amanat = pesen moral becik kang diandharake pangripta.'],
    ],
    essentialMnemonics: [
      'TRIK SWARA "A": Yen unine kaya /o/ (sapa, sega, desa) = JEJEG. Yen unine rata /a/ (bapak, anak) = MIRING.',
      'TRIK KRAMA ALUS: Kanggo wong tuwa/guru: Mangan dadi DHAHAR, Turu dadi SARE, Lunga dadi TINDAK, Ngombe dadi NGUNJUK!',
      'TRIK POLA UKARA: Jejer = Sapa sing tumindak? Wasesa = Nglakoni apa? Lesan = Apa sing dadi sasaran?',
    ],
    officialBookSource: 'Buku Tantri Basa Kelas 2 SD (Dinas Pendidikan Provinsi Jawa Timur) & Modul Guru Basa Jawa Kab. Sidoarjo.',
  },

  'btq': {
    curriculumCode: 'BTQ-K2-SDA',
    targetCompetency: 'Standar Kompetensi Baca Tulis Al-Qur’an (Kemenag & Dispendik Sidoarjo)',
    page1TableTitle: 'Tabel Kaidah Menulis, Menyambung & Harakat Hijaiah (Bab 1 & 2)',
    page1Headers: ['No. Soal SAS', 'Materi & Kaidah BTQ', 'Aturan Baku Huruf Arab & Mushaf Standar Kemenag'],
    page1Rows: [
      ['Soal 1–3', 'Arah & Jumlah Huruf Hijaiah', 'Huruf Arab ditulis dan dibaca dari KANAN ke KIRI. Jumlah huruf 29 (Alif & Hamzah pisah), 28 (gabung), atau 30 (+ Lam-Alif).'],
      ['Soal 4–7', '6 Huruf Pemutus (Hanya Sambung Kanan)', 'Huruf yang TIDAK BISA disambung ke huruf kirinya: Alif (ا), Dal (د), Dzal (ذ), Ra (ر), Zai (ز), Wau (و). Diserap: A-Da-Dza-Ra-Za-Wa.'],
      ['Soal 8–10', 'Bentuk Huruf di Awal, Tengah, Akhir', 'Huruf Mim di tengah (ـمـ), Kaf di tengah (ـكـ), Ba di awal (بـ), Ha kecil di tengah (ـحـ). Huruf Tha (ط) dan Zha (ظ) bentuknya tetap utuh.'],
      ['Soal 11–12', 'Bentuk Penulisan Hamzah (ء)', 'Ditulis sendiri (ء), di atas/bawah Alif (أ / إ), di atas Ya tanpa titik (ئـ), atau di atas Wau (ؤ).'],
      ['Soal 13–14', 'Mengurai Kata Arab ke Huruf Lepas', 'Mengurai: كِتَابٌ -> كِ + تَ + ا + بٌ (4 huruf) | أَحْسَنَ -> أَ + حْ + سَ + نَ (4 huruf lepas).'],
      ['Soal 15', 'Tanda Baca Harakat Tanwin', 'Fathatain (ـً) = -an (كِتَابًا). Kasratain (ـٍ) = -in (كِتَابٍ). Dammatain (ـٌ) = -un (كِتَابٌ). Menghasilkan bunyi vokal diakhiri "-n".'],
    ],
    page2TableTitle: 'Tabel Angka Arab, Rangkaian Kata & Surah Al-Qur’an (Bab 2–4)',
    page2Headers: ['No. Soal SAS', 'Topik SAS BTQ', 'Transliterasi Baku Kemenag RI, Kaidah & Makna Tauhid'],
    page2Rows: [
      ['Soal 16', 'Mengenal Angka Arab Dasar (١–١٠)', '١=1, ٢=2, ٣=3, ٤=4, ٥=5, ٦=6, ٧=7, ٨=8, ٩=9, ١٠=10. Angka ٣ = 3 dan ٧ = 7.'],
      ['Soal 17', 'Merangkai Huruf Arab Menjadi Kata', 'Merangkai: عَ + بْ + دُ + هُ -> عَبْدُهُ (Dal putus dari Ha) | جَ + نَّ + ةً -> جَنَّةً.'],
      ['Soal 18–19', 'Mad Thabi’i (Panjang 2 Harakat)', 'Fathah + Alif (ـَ ا), Kasrah + Ya sukun (ـِ يْ), Dammah + Wau sukun (ـُ وْ). Contoh: مُسْتَقِيْمٌ dan أَبَابِيْلَ.'],
      ['Soal 20–22', 'Identitas Surah Al-Fatihah', 'Surah ke-1, Makkiyah, 7 ayat (Basmalah = ayat 1). Nama lain: Ummul Qur’an (Induk Al-Qur’an) & As-Sab’ul Matsani (7 ayat berulang dalam salat).'],
      ['Soal 23–25', 'Ayat & Arti Surah Al-Fatihah', 'Ayat 2: Segala puji bagi Allah, Tuhan seluruh alam. Ayat 4: Maaliki yaumid-diin = Pemilik hari pembalasan. Ayat 5: Iyyaaka na’budu... = Hanya kepada-Mu kami menyembah & mohon tolong.'],
      ['Soal 26–28', 'Identitas & Arti Surah Al-Ikhlas', 'Surah ke-112, Makkiyah, 4 ayat. Memurnikan ketauhidan. Ayat 2: Allaahush-shamad = Allah tempat meminta segala sesuatu.'],
      ['Soal 29–30', 'Kandungan Tauhid Al-Ikhlas', 'Ayat 3: Lam yalid wa lam yuulad = Tidak beranak & tidak diperanakkan. Menyekutukan Allah = syirik (pelakunya = musyrik).'],
    ],
    essentialMnemonics: [
      'TRIK 6 HURUF PEMUTUS: Ingat "A-DA-DZA-RA-ZA-WA" (ا د ذ ر ز و). Setelah 6 huruf ini, huruf berikutnya WAJIB ditulis lepas/terpisah!',
      'TRIK MAD THABI’I: Ingat rumus panjang: A ketemu Alif, I ketemu Ya Sukun, U ketemu Wau Sukun (dibaca panjang 2 ketukan).',
      'TRIK SURAH: Al-Fatihah = Pembukaan (7 ayat). Al-Ikhlas = Memurnikan Keesaan Allah (4 ayat, Ash-Shamad = tempat meminta).',
    ],
    officialBookSource: 'Buku Muatan Lokal BTQ SD Kabupaten Sidoarjo & Mushaf Standar Indonesia Kementerian Agama RI.',
  },

  'matematika': {
    curriculumCode: 'MTK-K2-SAS1',
    targetCompetency: 'Domain Bilangan, Aljabar, Geometri, dan Pengukuran (Fase A - Kelas 2 SD)',
    page1TableTitle: 'Tabel Bilangan Cacah, Nilai Tempat & Operasi Hitung (Bab 1 & 2)',
    page1Headers: ['No. Soal SAS', 'Materi & Tipe Soal', 'Konsep Kunci, Aturan Baku & Cara Menghitung Cepat'],
    page1Rows: [
      ['Soal 1–3', 'Membilang Berkelompok 10-an', '1 ikat puluhan = 10 benda. 3 puluhan + 7 satuan = 30 + 7 = 37 (tiga puluh tujuh). Menghitung cepat tanpa mencacah satu per satu.'],
      ['Soal 4–5', 'Membaca & Menulis Lambang', '46 ditulis empat puluh enam (bukan enam puluh empat). 50 = lima puluh.'],
      ['Soal 6–8', 'Nilai Tempat Puluhan & Satuan', 'Pada bilangan 42: angka 4 menempati puluhan (nilai 40); angka 2 menempati satuan (nilai 2). Bentuk panjang: 39 = 3 puluhan + 9 satuan = 30 + 9.'],
      ['Soal 9–10', 'Membandingkan Bilangan (>, <, =)', 'Bandingkan angka puluhan terlebih dahulu. Jika sama, bandingkan satuan. Contoh: 45 > 42 (karena 5 > 2); 28 < 34 (karena 2 < 3).'],
      ['Soal 11–12', 'Mengurutkan Bilangan', 'Urut maju (+1 tiap langkah): 35, 36, 37, 38. Urut dari terbesar: pilih puluhan terbesar dulu (41, 39, 27, 23).'],
      ['Soal 13–14', 'Penjumlahan & Pasangan 10', 'Hitung maju dari bilangan terbesar: 12 + 6 = 18; 9 + 8 = 17. Pasangan bilangan 10 (number bonds): 4 pasangannya 6 karena 4 + 6 = 10.'],
      ['Soal 15', 'Operasi Bersusun Puluhan-Satuan', 'Sejajarkan satuan lurus satuan dan puluhan lurus puluhan, hitung mulai dari digit satuan paling kanan (24 + 15 = 39 poin).'],
    ],
    page2TableTitle: 'Tabel Bangun Datar, Bangun Ruang, Posisi & Pola (Bab 2–4)',
    page2Headers: ['No. Soal SAS', 'Geometri & Aljabar Pola', 'Sifat Bangun, Ciri Ruang 3D & Langkah Pola Berulang'],
    page2Rows: [
      ['Soal 16–17', 'Pengurangan & Selisih Nilai', 'Mencari selisih: bilangan besar dikurangi bilangan kecil (19 - 7 = 12; 16 - 11 = 5). Operasi campuran: 20 - 11 + 3 = 9 + 3 = 12.'],
      ['Soal 18–19', 'Segi Banyak vs Bentuk Lengkung', 'Segi banyak: bangun datar tertutup garis lurus (segitiga, segi empat). Lingkaran dibatasi garis lengkung sehingga BUKAN segi banyak.'],
      ['Soal 20–21', 'Sifat Segitiga & Segi Empat', 'Segitiga: 3 sisi & 3 sudut. Persegi panjang: 4 sisi (2 pasang sama panjang) & 4 sudut siku-siku. Gabungan 2 segitiga siku-siku = segi empat.'],
      ['Soal 22–24', 'Bangun Ruang 3D di Sekitar Kita', 'Kubus: 6 sisi persegi sama besar (dadu/rubik). Balok: sisi persegi panjang (pasta gigi). Tabung: alas & tutup lingkaran (kaleng susu). Kerucut: alas lingkaran & puncak lancip (topi pesta).'],
      ['Soal 25–27', 'Posisi Benda dari Sudut Pandang', 'Atas, bawah, depan, belakang, kanan, kiri. Posisi kanan-kiri pada gambar mengikuti tangan kanan dan tangan kiri pembaca.'],
      ['Soal 28–30', 'Pola Berulang (Warna, Bentuk, Gerak)', 'Temukan kelompok inti pola yang berulang teratur (misal: merah-kuning-biru atau lingkaran-segitiga-persegi), lalu lanjutkan urutan yang hilang.'],
    ],
    essentialMnemonics: [
      'TRIK TANDA PERBANDINGAN: Mulut simbol ">" selalu mencaplok bilangan yang LEBIH BESAR! (45 > 42).',
      'TRIK BANGUN RUANG: Dadu = KUBUS (sisi sama). Kaleng susu = TABUNG (alas lingkaran). Topi kerucut = KERUCUT. Pasta gigi = BALOK.',
      'TRIK NUMBER BONDS 10: 1+9=10, 2+8=10, 3+7=10, 4+6=10, 5+5=10. Gunakan untuk penjumlahan cepat!',
    ],
    officialBookSource: 'Buku Siswa Matematika Kelas 2 SD (Kemendikbudristek RI, Dara Retno Wulan & Rasfaniwaty).',
  },

  'pai': {
    curriculumCode: 'PAI-K2-SAS1',
    targetCompetency: 'Capaian Pembelajaran Al-Qur’an-Hadis, Akidah, Akhlak, Fikih & Tarikh (Fase A)',
    page1TableTitle: 'Tabel Surah An-Nas, Makharijul Huruf & Asmaulhusna (Bab 1–3)',
    page1Headers: ['No. Soal SAS', 'Materi & Dimensi PAI', 'Kaidah Syariat, Dalil Naqli & Nilai Karakter Islami'],
    page1Rows: [
      ['Soal 1–3', 'Surah An-Nas (Ayat, Arti & Golongan)', 'Surah ke-114 (penutup Al-Qur’an), 6 ayat, Makkiyah. An-Nas = Manusia. Perlindungan dari bisikan jahat setan yang bersembunyi.'],
      ['Soal 4–5', 'Al-Mu’awwidzatain & Menyambung Huruf', 'Surah Al-Falaq & An-Nas disebut Al-Mu’awwidzatain (dua surah perlindungan). Huruf بَ خِ لَ disambung menjadi بَخِلَ.'],
      ['Soal 6–7', 'Makharijul Huruf (Tempat Keluar Bunyi)', 'Dua bibir (Asy-Syafatain): ب، م، و، ف. Tenggorokan (Al-Halq): ء، هـ، ع، ح، غ، خ. Ba dan Mim keluar saat dua bibir merapat.'],
      ['Soal 8–10', 'Asmaulhusna Al-Hafiz & Al-Wali', 'Al-Hafiz = Maha Memelihara/Menjaga segala ciptaan-Nya di alam semesta. Al-Wali = Maha Melindungi/Menolong hamba-Nya yang beriman.'],
      ['Soal 11–13', 'Kasih Sayang kepada Sesama & Lingkungan', 'Menyayangi orang tua, santun kepada guru, rukun dengan teman, membuang sampah pada tempatnya, dan menyayangi kucing peliharaan.'],
      ['Soal 14–15', 'Sikap Empati & Tolong Menolong', 'Menjenguk teman yang sakit di rumah sakit dan mendoakannya agar segera sembuh merupakan wujud akhlak terpuji.'],
    ],
    page2TableTitle: 'Tabel Azan-Iqamah, Salat Fardu & Kisah Nabi Nuh a.s. (Bab 4 & 5)',
    page2Headers: ['No. Soal SAS', 'Fikih Ibadah & Kisah Teladan', 'Ketentuan Fikih Salat & Ibrah Perjuangan Dakwah Nabi'],
    page2Rows: [
      ['Soal 16–17', 'Azan dan Iqamah', 'Azan = seruan/panggilan masuk waktu salat fardu. Iqamah = seruan segera berdiri mendirikan salat berjamaah. Muazin = orang yang azan.'],
      ['Soal 18–19', 'Rakaat & Waktu 5 Salat Fardu', 'Subuh (2 rakaat - fajar), Zuhur (4 rakaat - siang), Asar (4 rakaat - sore), Magrib (3 rakaat - terbenam matahari), Isya (4 rakaat - malam). Total = 17 rakaat/hari.'],
      ['Soal 20–22', 'Rukun Gerakan & Bacaan Salat', 'Urutan: Niat -> Takbiratul Ihram -> Berdiri baca Al-Fatihah -> Rukuk tumakninah -> Iktidal -> Sujud 2 kali -> Duduk di antara 2 sujud -> Tahiyyat -> Salam.'],
      ['Soal 23–24', 'Syarat Sah & Menghadap Kiblat', 'Suci dari hadas dan najis, menutup aurat, masuk waktu salat, dan menghadap kiblat (Kakbah di Masjidil Haram, Makkah).'],
      ['Soal 25–27', 'Kisah Nabi Nuh a.s. & Bahtera Besar', 'Nabi Nuh a.s. berdakwah ratusan tahun dengan sabar. Diperintah Allah membuat bahtera/kapal besar di atas bukit untuk menyelamatkan orang beriman.'],
      ['Soal 28–30', 'Banjir Bandang & Pelajaran Kan’an', 'Banjir dahsyat menenggelamkan kaum kafir termasuk putra Nabi Nuh yang durhaka bernama Kan’an. Pelajaran: wajib taat kepada Allah & berbakti kepada orang tua.'],
    ],
    essentialMnemonics: [
      'TRIK ASMAULHUSNA: Al-HAFIZ = Maha Menjaga/Memelihara alam. Al-WALI = Maha Melindungi hamba beriman.',
      'TRIK RAKAAT SALAT 17: Subuh 2, Zuhur 4, Asar 4, Magrib 3, Isya 4 (Hafalan: 2 - 4 - 4 - 3 - 4 = 17).',
      'TRIK KISAH NABI NUH: Bahtera dibuat di atas bukit, hewan diselamatkan sepasang-sepasang, Kan’an tenggelam karena menolak beriman.',
    ],
    officialBookSource: 'Buku Siswa PAI dan Budi Pekerti Kelas 2 SD (Kemendikbudristek RI & Kemenag RI).',
  },

  'pjok': {
    curriculumCode: 'PJOK-K2-SAS1',
    targetCompetency: 'Pola Gerak Dasar, Kebugaran Jasmani & Karakter Sportif (Fase A)',
    page1TableTitle: 'Tabel Pola Tiga Gerak Dasar: Lokomotor, Nonlokomotor & Manipulatif (Unit 1–3)',
    page1Headers: ['No. Soal SAS', 'Klasifikasi Pola Gerak', 'Definisi, Ciri Khas & Contoh Nyata dalam Pembelajaran PJOK'],
    page1Rows: [
      ['Soal 1–5', 'Gerak Lokomotor (Berpindah Tempat)', 'Melompat = tumpuan 1 KAKI; Meloncat = tumpuan 2 KAKI bersama-sama. Berjalan jinjit, lari cepat & zig-zag, merangkak di bawah palang rintangan.'],
      ['Soal 6–10', 'Gerak Nonlokomotor (Di Tempat)', 'Gerakan anggota tubuh tanpa berpindah posisi: mengayun lengan pemanasan, meliukkan badan ke kanan-kiri, membungkuk, memutar kepala, sikap patung seimbang.'],
      ['Soal 11–15', 'Gerak Manipulatif (Memakai Alat/Bola)', 'Keterampilan memainkan atau mengendalikan benda/objek: melempar bola sasaran kaleng, menangkap bola melambung, menendang bola ke gawang, memukul bola kasti.'],
    ],
    page2TableTitle: 'Tabel Kebugaran Jasmani, Keseimbangan, Kelentukan & Sportivitas (Unit 3–4)',
    page2Headers: ['No. Soal SAS', 'Komponen Kebugaran & Nilai', 'Karakteristik Latihan, Sikap Tubuh & Nilai Fair Play'],
    page2Rows: [
      ['Soal 16–18', 'Fair Play & Sportivitas Olahraga', 'Saat menang tidak menyombongkan diri / tidak mengejek; saat kalah berlapang dada dan mengucapkan selamat kepada lawan. Menaati garis wasit.'],
      ['Soal 19–20', 'Kerja Sama Regu (Kolaborasi)', 'Permainan Gobak Sodor (Hadang), Menara Gelas, dan Tangkap Ekorku mengutamakan kekompakan dan komunikasi tim.'],
      ['Soal 21–23', 'Kecepatan & Kelincahan Reaksi', 'Kecepatan bereaksi pada permainan Batu-Gunting-Kertas (batu=mengepal, gunting=2 jari V, kertas=terbuka), Hijau-Hitam, dan lompat tali (skipping).'],
      ['Soal 24–25', 'Kelentukan (Fleksibilitas Otot)', 'Kemampuan sendi dan otot meregang maksimal agar tidak cedera: cium lutut (duduk selonjor lutut lurus), sikap kobra (angkat dada), sikap kayang membusur.'],
      ['Soal 26–28', 'Keseimbangan Statis (Diam di Tempat)', 'Sikap bangau (berdiri 1 kaki tangan rentang), sikap pesawat terbang (berdiri 1 kaki badan bungkuk rata), sikap huruf V (duduk angkat kedua kaki).'],
      ['Soal 29–30', 'Keseimbangan Dinamis (Bergerak)', 'Meniti garis lurus, berjalan di atas balok titian/bangku senam, berjalan jinjit membawa buku di atas kepala.'],
    ],
    essentialMnemonics: [
      'TRIK 3 GERAK UTAMA: LOKOMOTOR = Berpindah tempat · NONLOKOMOTOR = Diam di tempat · MANIPULATIF = Pakai bola/alat.',
      'TRIK KESEIMBANGAN: STATIS = Diam mematung (kapal terbang) · DINAMIS = Sambil berjalan (titian / jinjit).',
      'TRIK FAIR PLAY: Menang rendah hati, kalah berlapang dada, selalu hormati lawan dan wasit!',
    ],
    officialBookSource: 'Buku Panduan Guru PJOK Kelas 2 SD Kurikulum Merdeka (Kemendikbudristek RI).',
  },

  'pancasila': {
    curriculumCode: 'PKN-K2-SAS1',
    targetCompetency: 'Pancasila, UUD 1945, Bhinneka Tunggal Ika, dan NKRI (Fase A - Kelas 2 SD)',
    page1TableTitle: 'Tabel Aturan Rumah, Lambang Garuda & Makna Bulu 17-8-45 (Bab 1 & 2)',
    page1Headers: ['No. Soal SAS', 'Topik Aturan & Lambang Negara', 'Kaidah Konstitusional, Sejarah & Makna Filosofis'],
    page1Rows: [
      ['Soal 1–4', 'Aturan di Lingkungan Keluarga', 'Aturan rumah berlaku bagi SELURUH anggota keluarga (ayah, ibu, kakak, adik). Merapikan tempat tidur, melipat selimut, merapikan mainan setelah dipakai.'],
      ['Soal 5–6', 'Sopan Santun & Aturan Makan/Tidur', 'Berpamitan & mencium tangan orang tua sebelum berangkat sekolah. Cuci tangan, berdoa & duduk tenang saat makan. Tidur tepat waktu agar tidak terlambat.'],
      ['Soal 7–8', 'Aturan Rumah & Tata Tertib Sekolah', 'Di rumah: merapikan mainan sendiri setelah bermain. Di sekolah: tertib belajar di kelas, memperhatikan penjelasan guru, dan mengangkat tangan sebelum bertanya.'],
      ['Soal 9–10', 'Perancang Lambang Garuda Pancasila', 'Dirancang tahun 1950 oleh Sultan Hamid II dari Pontianak, disempurnakan oleh Presiden Ir. Soekarno. Kepala Garuda menoleh ke kanan (kebaikan).'],
      ['Soal 11–12', 'Semboyan Bhinneka Tunggal Ika', 'Tertulis pada pita putih yang dicengkeram kaki Garuda (dari Kitab Sutasoma karya Mpu Tantular): Berbeda-beda tetapi tetap satu jua.'],
      ['Soal 13–15', 'Makna Bulu Garuda (17 Agustus 1945)', 'Masing-masing sayap = 17 helai (tanggal kemerdekaan); Ekor = 8 helai (bulan Agustus); Pangkal ekor = 19 helai & Leher = 45 helai (tahun 1945).'],
    ],
    page2TableTitle: 'Tabel 5 Simbol Sila, Pengamalan Nyata & Tokoh Perumus (Bab 2–4)',
    page2Headers: ['No. Soal SAS', 'Sila Pancasila & Simbol Perisai', 'Contoh Nyata Perilaku Siswa di Sekolah & Tokoh Sejarah'],
    page2Rows: [
      ['Soal 16–17', 'Sila ke-1: Bintang Emas (Ketuhanan)', 'Berdoa sebelum belajar/makan menurut agama masing-masing, toleransi & menghormati teman berbeda agama yang sedang beribadah.'],
      ['Soal 18–19', 'Sila ke-2: Rantai Emas (Kemanusiaan)', 'Gelang persegi (pria) & lingkaran (wanita) berkaitan. Menolong teman yang jatuh, mengantar teman sakit ke UKS, tidak mengejek sesama.'],
      ['Soal 20–21', 'Sila ke-3: Pohon Beringin (Persatuan)', 'Pohon rindang & akar gantung. Gotong royong membersihkan kelas, piket bersama tanpa membeda-bedakan suku/budaya.'],
      ['Soal 22–23', 'Sila ke-4: Kepala Banteng (Kerakyatan)', 'Banteng suka berkumpul. Musyawarah memilih ketua kelas dan jadwal piket, menghargai pendapat orang lain saat diskusi.'],
      ['Soal 24–26', 'Sila ke-5: Padi dan Kapas (Keadilan)', 'Padi (pangan) & Kapas (sandang). Bersikap adil membagi tugas, hidup hemat, rajin menabung di celengan, tidak boros.'],
      ['Soal 27–30', 'Tokoh Perumus Dasar Negara (BPUPKI)', '3 Pengusul dasar negara: Moh. Yamin (29 Mei), Soepomo (31 Mei), Ir. Soekarno (1 Juni 1945). Wakil Ketua Panitia Sembilan: Drs. Moh. Hatta.'],
    ],
    essentialMnemonics: [
      'TRIK URUTAN BULU 17-8-1945: Sayap = 17, Ekor = 8, Pangkal Ekor = 19, Leher = 45 (Hari Proklamasi Kemerdekaan RI).',
      'TRIK 5 SIMBOL SILA: 1 Bintang (Doa), 2 Rantai (Tolong teman), 3 Beringin (Piket bersama), 4 Banteng (Musyawarah), 5 Padi Kapas (Hemat menabung).',
      'TRIK TOKOH: Perumus Pancasila BPUPKI (1945) = Soekarno, Hatta, Yamin, Soepomo. Perancang Garuda (1950) = Sultan Hamid II.',
    ],
    officialBookSource: 'Buku Siswa Pendidikan Pancasila Kelas 2 SD (Kemendikbudristek RI) & Dokumen Sejarah Badan Bahasa.',
  },

  'seni-rupa': {
    curriculumCode: 'SR-K2-SAS1',
    targetCompetency: 'Mengalami, Menciptakan, Merefleksikan & Berpikir Artistik (Fase A - Kelas 2 SD)',
    page1TableTitle: 'Tabel Garis, Bidang Organis/Geometris & Teori Warna (Unit 1 & 2)',
    page1Headers: ['No. Soal SAS', 'Elemen Rupa & Teori Dasar', 'Ciri Visual, Definisi Baku & Rumus Percampuran Warna'],
    page1Rows: [
      ['Soal 1–4', 'Arah Garis & Motif Huruf', 'Vertikal = tegak berdiri (|); Horizontal = mendatar (—); Diagonal = miring (/); Zig-zag = patah tajam (huruf Z dan N); Lengkung = melingkar (huruf C, D, bulan sabit).'],
      ['Soal 5', 'Kontur (Garis Luar)', 'Garis paling luar yang membatasi wujud suatu bentuk gambar sehingga batas objek terlihat jelas dan tegas.'],
      ['Soal 6–8', 'Bidang Organis vs Geometris', 'Bidang Organis = bentuk alami bebas tidak beraturan (daun, awan, buah, hewan). Bidang Geometris = bentuk beraturan terukur (segitiga, persegi, lingkaran).'],
      ['Soal 9–10', 'Warna Primer (Warna Pokok)', 'Warna murni yang tidak dapat dihasilkan dari campuran warna lain: Merah, Kuning, dan Biru (Me-Ku-Bi).'],
      ['Soal 11–13', 'Warna Sekunder (Campuran Primer)', 'Biru + Kuning = Hijau. Merah + Kuning = Oranye (Jingga). Merah + Biru = Ungu. Perbandingan seimbang 1:1.'],
      ['Soal 14–15', 'Warna Netral (Akromatik)', 'Putih dan Hitam BUKAN warna primer atau sekunder, melainkan warna netral untuk mengatur terang dan gelap.'],
    ],
    page2TableTitle: 'Tabel Dimensi Karya, Apresiasi, Alat-Bahan & 4 Teknik Berkarya (Unit 3 & 4)',
    page2Headers: ['No. Soal SAS', 'Karya Seni, Alat & Teknik', 'Karakteristik Karya, Prosedur Pembuatan & Trik Identifikasi'],
    page2Rows: [
      ['Soal 16–17', 'Karya 2D vs Seni Rupa Terapan', '2 Dimensi: panjang & lebar, dilihat dari arah depan (lukisan, poster, gambar). Seni Terapan: indah sekaligus punya fungsi pakai (piring keramik, tas anyaman).'],
      ['Soal 18–19', 'Apresiasi Seni & Teknik ATM', 'Apresiasi = mengamati dan menghargai karya teman dengan santun dan memuji kelebihannya. ATM = Amati, Tiru, Modifikasi untuk mencari ide baru.'],
      ['Soal 20–21', 'Alat vs Bahan & Jenis Pewarna', 'Alat (tidak habis): kuas, gunting, palet, penggaris, pensil. Bahan (habis): kertas, lem, cat, tanah liat. Pewarna kering: krayon, pensil warna. Pewarna basah: cat air.'],
      ['Soal 22–23', 'Playdough Rumahan & Bahan Alami', 'Playdough buatan: terigu, garam, air, pewarna, dan minyak goreng (agar lentur dan tidak lengket). Bahan lunak alami dari alam: tanah liat.'],
      ['Soal 24–26', 'Teknik Dussel (Gosok) & Hapus Arsir', 'Dussel: menggosok goresan pensil mendatar dengan jari, kapas, atau tisu untuk menghasilkan bayangan halus. Hapus arsir: seperti jari di kaca jendela berdebu.'],
      ['Soal 27–28', 'Teknik Kolase (Aneka Bahan Berbeda)', 'Menempelkan potongan berbagai bahan bertekstur berbeda (kertas warna, daun kering, biji, kain perca) pada satu pola gambar. (Mozaik = kepingan sejenis).'],
      ['Soal 29–30', 'Teknik Membentuk 3D (Cubit & Pilin)', 'Teknik Cubit (pinching): menjepit & menekan dengan ibu jari dan telunjuk. Teknik Pilin (coiling): memelintir tanah liat memanjang seperti tali bertingkat.'],
    ],
    essentialMnemonics: [
      'TRIK WARNA SEKUNDER: B + K = HIJAU (Daun) · M + K = ORANYE (Jeruk) · M + B = UNGU (Anggur).',
      'TRIK TEKNIK 3D TANAH LIAT: CUBIT (Pinching) = Jepit jempol-telunjuk · PILIN (Coiling) = Pelintir jadi tali panjang.',
      'TRIK DUSSEL vs KOLASE: DUSSEL = Gosok arsir jadi halus · KOLASE = Tempel aneka bahan berbeda tekstur.',
    ],
    officialBookSource: 'Buku Panduan Guru Seni Rupa Kelas 2 SD Kurikulum Merdeka (Kemendikbudristek RI).',
  },

  'bahasa-inggris': {
    curriculumCode: 'ENG-K2-SAS1',
    targetCompetency: 'Elemen Menyimak-Berbicara & Membaca-Memirsa My Next Words Grade 2 (Fase A)',
    page1TableTitle: 'Tabel Kosakata Buah, Pola Do/Does & Benda Kelas (Unit 1–3 · Soal 1–15)',
    page1Headers: ['No. Soal SAS', 'Materi & Unit My Next Words', 'Kosakata Baku, Pola Kalimat & Kunci Jawaban Tepat'],
    page1Rows: [
      ['Soal 1–3', 'Unit 1: Fruits & "I like ..."', 'Banana (pisang), orange (jeruk), snakefruit (salak), watermelon (semangka), strawberry (stroberi). "I like banana." = menyatakan kesukaan.'],
      ['Soal 4–5', 'Unit 1: Asking "Do you like...?"', 'Tanya: "Do you like an apple, Made?" Jawab Ya: "Yes, I do." Jawab Tidak: "No, I don’t. I like mango." (don’t = do not).'],
      ['Soal 6–8', 'Unit 2: He/She Likes (+ -s)', 'Subjek tunggal orang ketiga memakai akhiran -s: "My father likes watermelon." / "She likes grapes and pears."'],
      ['Soal 9–10', 'Unit 2: Does / Doesn’t Like', 'Negatif: "My brother doesn’t like durian." Tanya Does: Grandfather -> "Yes, he does." Grandmother -> "No, she doesn’t."'],
      ['Soal 11–13', 'Unit 3: Classroom & There is/are', 'Ruler (penggaris), eraser (penghapus), sharpener (rautan), whiteboard. 1 benda = "There is"; >1 benda = "There are four rulers".'],
      ['Soal 14–15', 'Unit 3: Reading Classroom Text', 'Cupboard (lemari), bookshelf (rak buku), twelve chairs (12 kursi), six tables (6 meja), map on the wall (peta di dinding).'],
    ],
    page2TableTitle: 'Tabel Angka 11–20, Prepositions & My Family (Unit 4–6 · Soal 16–30)',
    page2Headers: ['No. Soal SAS', 'Topik Grammar & Bacaan', 'Aturan Penggunaan & Makna Kosakata Buku Paket'],
    page2Rows: [
      ['Soal 16–18', 'Unit 4: Numbers 11–20', '11 eleven, 12 twelve, 13 thirteen, 14 fourteen, 15 fifteen, 16 sixteen, 17 seventeen, 18 eighteen, 19 nineteen, 20 twenty.'],
      ['Soal 19–20', 'Unit 4: Counting & "How many"', 'Eleven (11) + nine (9) = twenty (20). Menanyakan jumlah benda dapat dihitung memakai kata tanya "How many ... are there?".'],
      ['Soal 21–23', 'Unit 5: Prepositions of Place', 'Under = di bawah (under the chair); On = di atas meja (on the study table); In = di dalam; Beside = Next to = di samping.'],
      ['Soal 24–25', 'Unit 5: In vs On (Bag & Wall)', 'Di dalam tas = "in the bag". Menempel di permukaan dinding kelas = "on the wall" (put the map on the wall).'],
      ['Soal 26–27', 'Unit 6: Aisyah’s Family Text', 'Father Mr. Ahmad = teacher (guru). Mother Mrs. Fatimah = housewife (ibu rumah tangga). Sister Cici = smart (pintar) and cute (lucu).'],
      ['Soal 28–30', 'Unit 6: Pronouns & Greetings', 'Laki-laki: He / His. Perempuan: She / Her ("Her name is Mrs. Maria"). Pukul 07.00 pagi menyapa guru: "Good morning, Ma’am".'],
    ],
    essentialMnemonics: [
      'TRIK DO vs DOES: I / You -> Do / Don’t (like). He / She / Father / Mother -> Does / Doesn’t (likes + s pada kalimat positif!).',
      'TRIK THERE IS vs ARE: Satu benda (a/one) = There IS. Banyak benda (twelve/seventeen + s) = There ARE.',
      'TRIK LETAK BENDA: IN = di dalam wadah · ON = menempel permukaan/dinding · UNDER = di kolong · BESIDE = next to (di sebelah).',
    ],
    officialBookSource: 'Buku Siswa Bahasa Inggris "My Next Words Grade 2" SD/MI (Kemendikbudristek RI).',
  },

  'seni-musik': {
    curriculumCode: 'SM-K2-SAS1',
    targetCompetency: 'Mengalami, Menciptakan, Merefleksikan & Berpikir Artistik Musik (Fase A)',
    page1TableTitle: 'Tabel Sumber Bunyi, Unsur Nada & Pola Birama Musik (Unit 1 & 2 · Soal 1–15)',
    page1Headers: ['No. Soal SAS', 'Unsur Musik & Ritme', 'Definisi Baku, Eksperimen Kelas & Ciri Khas Suara'],
    page1Rows: [
      ['Soal 1–3', 'Bunyi Alam vs Bunyi Buatan', 'Alam: angin, gemericik air, ombak, guntur, kicau burung. Buatan: peluit polisi, klakson, bel listrik, tepuk tangan.'],
      ['Soal 4', 'Warna Bunyi (Timbre)', 'Ciri khas pembeda kualitas suara tiap orang (Wulan vs David) atau antaralat musik walau menyanyikan nada yang sama.'],
      ['Soal 5–6', 'Body Percussion & Media Bekas', 'Musik tubuh: tepuk tangan, hentak kaki, jentik jari. Botol plastik diisi beras/jagung lalu digoyang menirukan alat musik marakas.'],
      ['Soal 7–8', 'Eksperimen Gelas Air & Nada', 'Gelas berisi SEDIKIT air bergetar paling cepat sehingga nadanya paling TINGGI. Nada = getaran teratur; Desah = tak teratur.'],
      ['Soal 9–10', 'Pitch (Tinggi Nada) & Dinamika', 'Suara kucing nyaring = nada tinggi; suara sapi berat = nada rendah. Dinamika = keras dan lembutnya bunyi/suara dalam lagu.'],
      ['Soal 11–15', 'Ketukan, Tempo & Birama', 'Ketukan (beat) = detak ajeg konstan. Tempo = cepat lambat lagu. Birama: 2/4 (2 ketuk), 3/4 (3 ketuk: Burung Kakatua), 4/4 (4 ketuk: Balonku).'],
    ],
    page2TableTitle: 'Tabel Alat Musik, Notasi Angka & Ansambel Lagu (Unit 3 & 4 · Soal 16–30)',
    page2Headers: ['No. Soal SAS', 'Instrumen, Notasi & Lagu', 'Klasifikasi Alat, Tangga Nada & Apresiasi Pertunjukan'],
    page2Rows: [
      ['Soal 16', 'Melanjutkan Pola Irama', 'Satu kelompok inti berulang (PROK-prok-DUK): setelah selesai 1 putaran DUK, ulang kembali dari awal (PROK-prok).'],
      ['Soal 17–20', 'Alat Musik Ritmis vs Melodis', 'Ritmis (ketukan): kendang, rebana, marakas (digoyang), triangle (dipukul). Melodis (bernada): pianika, rekorder, angklung (bambu Jabar).'],
      ['Soal 21–22', 'Notasi Angka 1–7 & Tanda Titik', 'Urutan: 1(do) 2(re) 3(mi) 4(fa) 5(sol) 6(la) 7(si). Not 1-3-5 = do-mi-sol. Titik di kanan not ("5 .") memanjangkan nada.'],
      ['Soal 23–24', 'Pencipta Lagu Wajib & Anak', 'W.R. Supratman = Indonesia Raya (sikap tegak). Ibu Sud = Tik-Tik Bunyi Hujan & Naik-Naik ke Puncak Gunung (pemandangan cemara).'],
      ['Soal 25', 'Lagu Daerah Jawa Timur', 'Lagu daerah Jawa Timur: "Rek Ayo Rek" (Surabaya) & "Tanduk Majeng" (Madura). Apuse = Papua; Soleram = Riau.'],
      ['Soal 27–30', 'Ansambel, Artikulasi & Apresiasi', 'Ansambel = main musik berkelompok dengan kompak & saling mendengar. Artikulasi = kejelasan vokal a-i-u-e-o. Apresiasi = tepuk tangan & pujian sopan.'],
    ],
    essentialMnemonics: [
      'TRIK GELAS AIR: Air SEDIKIT = getar cepat = Nada TINGGI · Air PENUH = Nada RENDAH.',
      'TRIK BIRAMA: 2/4 = 1-2 · 3/4 = 1-2-3 (Burung Kakatua) · 4/4 = 1-2-3-4 (Indonesia Raya & Balonku).',
      'TRIK ALAT MUSIK: Bisa main lagu do-re-mi = MELODIS (Pianika, Rekorder, Angklung). Pengatur ketukan = RITMIS (Marakas, Kendang, Triangle).',
    ],
    officialBookSource: 'Buku Panduan Guru Seni Musik Kelas 2 SD Kurikulum Merdeka (Kemendikbudristek RI).',
  },
};

/**
 * Builds the complete HTML page for a single subject (strictly 2 pages)
 */
function buildSubjectPagesHtml(
  guide: StudyGuide,
  meta: SubjectMeta,
  subjectIndex: number,
  totalSubjects: number
): string {
  const mapData = SUBJECT_SAS_MAPPING[guide.subjectId];
  if (!mapData) return '';

  const page1Number = subjectIndex * 2 + 1;
  const page2Number = subjectIndex * 2 + 2;
  const totalPages = totalSubjects * 2;

  // Chapter 1 & Chapter 2 highlights for Page 1
  const chap1 = guide.chapters[0];
  const chap2 = guide.chapters[1];

  // Chapter 3 & Chapter 4 highlights for Page 2
  const chap3 = guide.chapters[2];
  const chap4 = guide.chapters[3];

  return `
  <!-- ==================== MAPEL: ${escapeHtml(meta.name)} (PAGE 1 DARI 2) ==================== -->
  <div class="sheet-page" id="page-${page1Number}">
    <!-- Header Instansi & Identitas Ujian -->
    <div class="page-top-header">
      <div class="header-branding">
        <div class="brand-logo-box">MP</div>
        <div class="brand-texts">
          <div class="brand-title">BIMBINGAN BELAJAR MAUPINTAR · SIDOARJO</div>
          <div class="brand-subtitle">MODUL PENDAMPING RESMI MATERI INTI &amp; STRATEGI SUKSES SAS KELAS 2 SD</div>
        </div>
      </div>
      <div class="header-badges">
        <span class="badge badge-emerald">${escapeHtml(mapData.curriculumCode)}</span>
        <span class="badge badge-dark">HALAMAN 1 DARI 2</span>
      </div>
    </div>

    <!-- Subject Banner -->
    <div class="subject-banner">
      <div class="subject-title-row">
        <h1 class="subject-name">${escapeHtml(meta.name)}</h1>
        <span class="subject-tag">Fase A · Kelas 2 SD · Kurikulum Merdeka Kemendikbudristek</span>
      </div>
      <div class="subject-desc">
        <strong>Capaian Pembelajaran (CP):</strong> ${escapeHtml(mapData.targetCompetency)}
      </div>
    </div>

    <!-- Rangkuman Konsep Bab 1 & Bab 2 -->
    <div class="content-columns-2">
      <div class="card-box">
        <div class="card-box-header bg-emerald">
          <span class="box-icon">📖</span> ${escapeHtml(chap1?.title || 'Bab 1')}
        </div>
        <div class="card-box-body">
          <p class="summary-lead">${escapeHtml(chap1?.summary || '')}</p>
          <ul class="bullet-list">
            ${(chap1?.keyConcepts || []).slice(0, 4).map((k) => `<li>${escapeHtml(k)}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="card-box">
        <div class="card-box-header bg-sky">
          <span class="box-icon">💡</span> ${escapeHtml(chap2?.title || 'Bab 2')}
        </div>
        <div class="card-box-body">
          <p class="summary-lead">${escapeHtml(chap2?.summary || '')}</p>
          <ul class="bullet-list">
            ${(chap2?.keyConcepts || []).slice(0, 4).map((k) => `<li>${escapeHtml(k)}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>

    <!-- Tabel Pemetaan Soal SAS No. 1–15 -->
    <div class="table-section">
      <div class="table-title">
        <span>📋</span> ${escapeHtml(mapData.page1TableTitle)}
      </div>
      <table class="sas-table">
        <thead>
          <tr>
            <th style="width: 15%;">${escapeHtml(mapData.page1Headers[0])}</th>
            <th style="width: 27%;">${escapeHtml(mapData.page1Headers[1])}</th>
            <th style="width: 58%;">${escapeHtml(mapData.page1Headers[2])}</th>
          </tr>
        </thead>
        <tbody>
          ${mapData.page1Rows
            .map(
              (r) => `
            <tr>
              <td class="text-center font-bold text-emerald">${escapeHtml(r[0])}</td>
              <td class="font-bold">${escapeHtml(r[1])}</td>
              <td>${escapeHtml(r[2])}</td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
    </div>

    <!-- Page 1 Footer -->
    <div class="page-bottom-footer">
      <div>Bimbel MauPintar Sidoarjo · Dokumen Resmi Bahan Ajar &amp; Ujian SAS Kelas 2 SD</div>
      <div class="font-bold">Mapel: ${escapeHtml(meta.name)} · Hal. 1 dari 2 (Total Hal. ${page1Number} dari ${totalPages})</div>
    </div>
  </div>

  <!-- ==================== MAPEL: ${escapeHtml(meta.name)} (PAGE 2 DARI 2) ==================== -->
  <div class="sheet-page" id="page-${page2Number}">
    <!-- Header Instansi & Identitas Ujian Lanjutan -->
    <div class="page-top-header">
      <div class="header-branding">
        <div class="brand-logo-box">MP</div>
        <div class="brand-texts">
          <div class="brand-title">BIMBINGAN BELAJAR MAUPINTAR · SIDOARJO</div>
          <div class="brand-subtitle">MODUL PENDAMPING RESMI MATERI INTI &amp; STRATEGI SUKSES SAS KELAS 2 SD</div>
        </div>
      </div>
      <div class="header-badges">
        <span class="badge badge-emerald">${escapeHtml(mapData.curriculumCode)}</span>
        <span class="badge badge-dark">HALAMAN 2 DARI 2</span>
      </div>
    </div>

    <!-- Subject Continuation Title -->
    <div class="subject-banner-mini">
      <h2 class="subject-name-mini">${escapeHtml(meta.name)} (Lanjutan: Bab 3, Bab 4 &amp; Pemetaan SAS 16–30)</h2>
    </div>

    <!-- Rangkuman Konsep Bab 3 & Bab 4 -->
    <div class="content-columns-2">
      <div class="card-box">
        <div class="card-box-header bg-emerald">
          <span class="box-icon">⚡</span> ${escapeHtml(chap3?.title || 'Bab 3')}
        </div>
        <div class="card-box-body">
          <p class="summary-lead">${escapeHtml(chap3?.summary || '')}</p>
          <ul class="bullet-list">
            ${(chap3?.keyConcepts || []).slice(0, 4).map((k) => `<li>${escapeHtml(k)}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="card-box">
        <div class="card-box-header bg-sky">
          <span class="box-icon">🎯</span> ${escapeHtml(chap4?.title || 'Bab 4')}
        </div>
        <div class="card-box-body">
          <p class="summary-lead">${escapeHtml(chap4?.summary || '')}</p>
          <ul class="bullet-list">
            ${(chap4?.keyConcepts || []).slice(0, 4).map((k) => `<li>${escapeHtml(k)}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>

    <!-- Tabel Pemetaan Soal SAS No. 16–30 -->
    <div class="table-section">
      <div class="table-title">
        <span>📋</span> ${escapeHtml(mapData.page2TableTitle)}
      </div>
      <table class="sas-table">
        <thead>
          <tr>
            <th style="width: 15%;">${escapeHtml(mapData.page2Headers[0])}</th>
            <th style="width: 27%;">${escapeHtml(mapData.page2Headers[1])}</th>
            <th style="width: 58%;">${escapeHtml(mapData.page2Headers[2])}</th>
          </tr>
        </thead>
        <tbody>
          ${mapData.page2Rows
            .map(
              (r) => `
            <tr>
              <td class="text-center font-bold text-sky">${escapeHtml(r[0])}</td>
              <td class="font-bold">${escapeHtml(r[1])}</td>
              <td>${escapeHtml(r[2])}</td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
    </div>

    <!-- Trik Cepat & Sumber Rujukan Resmi -->
    <div class="trik-and-sources-box">
      <div class="trik-section">
        <div class="trik-title">
          <span>💡</span> POLA CARA BERPIKIR CEPAT &amp; TRIK LOLOS SAS NILAI 100 (${escapeHtml(meta.name)}):
        </div>
        <ul class="trik-list">
          ${mapData.essentialMnemonics.map((m) => `<li><strong>•</strong> ${escapeHtml(m)}</li>`).join('')}
        </ul>
      </div>

      <div class="sources-strip">
        <strong>Sumber Referensi Resmi &amp; Modul Pendamping:</strong> ${escapeHtml(mapData.officialBookSource)}
      </div>
    </div>

    <!-- Page 2 Footer -->
    <div class="page-bottom-footer">
      <div>Bimbel MauPintar Sidoarjo · Dokumen Resmi Bahan Ajar &amp; Ujian SAS Kelas 2 SD</div>
      <div class="font-bold">Mapel: ${escapeHtml(meta.name)} · Hal. 2 dari 2 (Total Hal. ${page2Number} dari ${totalPages}) · Lolos KKM 75!</div>
    </div>
  </div>
  `;
}

/**
 * Generates the complete standalone HTML document with print styling
 */
export function generateFullPrintModuleHtml(
  guides: StudyGuide[],
  subjects: SubjectMeta[],
  singleSubjectId?: SubjectId
): string {
  const filteredGuides = singleSubjectId
    ? guides.filter((g) => g.subjectId === singleSubjectId)
    : guides;

  const subjectMap = subjects.reduce(
    (acc, s) => {
      acc[s.id] = s;
      return acc;
    },
    {} as Record<SubjectId, SubjectMeta>
  );

  const pagesHtml = filteredGuides
    .map((guide, idx) => {
      const meta = subjectMap[guide.subjectId];
      if (!meta) return '';
      return buildSubjectPagesHtml(guide, meta, idx, filteredGuides.length);
    })
    .join('\n');

  const title = singleSubjectId
    ? `Modul_Materi_SAS_${singleSubjectId.toUpperCase()}_Kelas2_SD_MauPintar`
    : `Buku_Modul_Lengkap_Materi_SAS_${filteredGuides.length}Mapel_Kelas2_SD_MauPintar`;

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <style>
    /* Reset & Base Fonts */
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      color: #1A201A;
      background-color: #E2DDD5;
      font-size: 8.5pt;
      line-height: 1.35;
      -webkit-font-smoothing: antialiased;
    }

    /* Interactive Floating Action Bar (Hidden during Print) */
    .screen-control-bar {
      position: sticky;
      top: 0;
      z-index: 999;
      background: #14532D;
      color: #FFFFFF;
      padding: 12px 20px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.25);
    }

    .screen-control-bar .title-group h1 {
      font-size: 15px;
      font-weight: 800;
      letter-spacing: 0.5px;
    }

    .screen-control-bar .title-group p {
      font-size: 11px;
      color: #A7F3D0;
    }

    .screen-btn-group {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .btn-action {
      background: #0284C7;
      color: #FFFFFF;
      border: 2px solid #0369A1;
      padding: 8px 16px;
      font-size: 12px;
      font-weight: 800;
      cursor: pointer;
      border-radius: 4px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      text-decoration: none;
      transition: background 0.15s;
    }

    .btn-action:hover {
      background: #0369A1;
    }

    .btn-action.btn-emerald {
      background: #1F9D55;
      border-color: #14532D;
    }

    .btn-action.btn-emerald:hover {
      background: #15803D;
    }

    .screen-tip {
      background: rgba(255,255,255,0.12);
      border-left: 3px solid #F59E0B;
      padding: 4px 10px;
      font-size: 11px;
      color: #FEF3C7;
    }

    /* Page Container for Preview & Print */
    .print-canvas {
      max-width: 210mm;
      margin: 20px auto;
    }

    /* Strict A4 Sheet (210mm x 297mm) */
    .sheet-page {
      width: 210mm;
      min-height: 297mm;
      max-height: 297mm;
      padding: 10mm 12mm 9mm 12mm;
      margin: 0 auto 20px auto;
      background: #FFFFFF;
      box-shadow: 0 4px 15px rgba(0,0,0,0.1);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      page-break-after: always;
      break-after: page;
    }

    /* Header Styling */
    .page-top-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 2.5px solid #14532D;
      padding-bottom: 4px;
      margin-bottom: 6px;
    }

    .header-branding {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .brand-logo-box {
      width: 28px;
      height: 28px;
      background: #14532D;
      color: #FFFFFF;
      font-weight: 900;
      font-size: 13px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 4px;
      border: 1.5px solid #064E3B;
    }

    .brand-title {
      font-size: 10.5pt;
      font-weight: 900;
      color: #14532D;
      line-height: 1.1;
      letter-spacing: 0.3px;
    }

    .brand-subtitle {
      font-size: 6.8pt;
      color: #4A5248;
      font-weight: 700;
      letter-spacing: 0.2px;
    }

    .header-badges {
      display: flex;
      align-items: center;
      gap: 5px;
    }

    .badge {
      display: inline-block;
      padding: 2px 6px;
      border-radius: 3px;
      font-size: 6.8pt;
      font-weight: 800;
      letter-spacing: 0.3px;
    }

    .badge-emerald {
      background: #ECFDF5;
      color: #065F46;
      border: 1px solid #10B981;
    }

    .badge-dark {
      background: #1E241E;
      color: #FFFFFF;
    }

    /* Subject Banners */
    .subject-banner {
      background: #FAF7F0;
      border: 1.5px solid #3B4239;
      border-left: 5px solid #14532D;
      padding: 5px 8px;
      margin-bottom: 6px;
    }

    .subject-title-row {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
    }

    .subject-name {
      font-size: 12.5pt;
      font-weight: 900;
      color: #14532D;
      line-height: 1.1;
    }

    .subject-tag {
      font-size: 7pt;
      font-weight: 700;
      color: #074366;
    }

    .subject-desc {
      font-size: 7.2pt;
      color: #2D332B;
      margin-top: 2px;
      line-height: 1.25;
    }

    .subject-banner-mini {
      background: #FAF7F0;
      border-bottom: 1.5px solid #14532D;
      padding: 3px 0;
      margin-bottom: 6px;
    }

    .subject-name-mini {
      font-size: 10.5pt;
      font-weight: 900;
      color: #14532D;
    }

    /* 2-Column Summary Cards */
    .content-columns-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
      margin-bottom: 6px;
    }

    .card-box {
      border: 1px solid #C4BDAD;
      background: #FFFFFF;
      overflow: hidden;
    }

    .card-box-header {
      padding: 3px 6px;
      font-size: 7.6pt;
      font-weight: 800;
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .bg-emerald {
      background: #D1FAE5;
      color: #064E3B;
      border-bottom: 1px solid #A7F3D0;
    }

    .bg-sky {
      background: #E0F2FE;
      color: #0C4A6E;
      border-bottom: 1px solid #BAE6FD;
    }

    .card-box-body {
      padding: 4px 6px;
    }

    .summary-lead {
      font-size: 7.2pt;
      font-weight: 600;
      color: #1E241E;
      line-height: 1.25;
      margin-bottom: 4px;
      border-bottom: 1px dashed #E5DEC9;
      padding-bottom: 3px;
    }

    .bullet-list {
      list-style-type: none;
      padding-left: 0;
    }

    .bullet-list li {
      font-size: 6.9pt;
      line-height: 1.28;
      color: #262E26;
      margin-bottom: 2.5px;
      position: relative;
      padding-left: 9px;
    }

    .bullet-list li::before {
      content: "▪";
      position: absolute;
      left: 0;
      color: #14532D;
      font-size: 8pt;
      line-height: 1;
    }

    /* SAS Mapping Table */
    .table-section {
      margin-bottom: 6px;
      flex-grow: 1;
    }

    .table-title {
      font-size: 7.8pt;
      font-weight: 800;
      color: #1E241E;
      margin-bottom: 3px;
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .sas-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 6.8pt;
      line-height: 1.25;
    }

    .sas-table th, .sas-table td {
      border: 1px solid #D6D2C8;
      padding: 2.5px 5px;
      vertical-align: top;
    }

    .sas-table th {
      background: #2D332B;
      color: #FFFFFF;
      font-weight: 800;
      text-align: left;
      font-size: 7pt;
    }

    .sas-table tr:nth-child(even) td {
      background: #FAF8F5;
    }

    .text-center { text-align: center; }
    .font-bold { font-weight: 700; }
    .text-emerald { color: #065F46; }
    .text-sky { color: #0369A1; }

    /* Page 2 Bottom Trik & Sources Box */
    .trik-and-sources-box {
      background: #FFFBEB;
      border: 1.5px solid #F59E0B;
      padding: 5px 8px;
      margin-bottom: 6px;
    }

    .trik-title {
      font-size: 7.4pt;
      font-weight: 800;
      color: #92400E;
      margin-bottom: 3px;
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .trik-list {
      list-style-type: none;
    }

    .trik-list li {
      font-size: 6.8pt;
      color: #78350F;
      line-height: 1.25;
      margin-bottom: 2px;
    }

    .sources-strip {
      border-top: 1px dashed #FCD34D;
      margin-top: 4px;
      padding-top: 3px;
      font-size: 6.4pt;
      color: #4A5248;
    }

    /* Page Footer */
    .page-bottom-footer {
      border-top: 1.5px solid #3B4239;
      padding-top: 3px;
      display: flex;
      justify-content: space-between;
      font-size: 6.6pt;
      color: #555E55;
    }

    /* Print Media Rules */
    @media print {
      @page {
        size: A4 portrait;
        margin: 0;
      }

      body {
        background: #FFFFFF;
        font-size: 8.5pt;
      }

      .screen-control-bar {
        display: none !important;
      }

      .print-canvas {
        max-width: 100%;
        margin: 0;
      }

      .sheet-page {
        width: 210mm;
        height: 297mm;
        min-height: 297mm;
        max-height: 297mm;
        padding: 9mm 11mm 8mm 11mm;
        margin: 0;
        box-shadow: none;
        page-break-after: always;
        break-after: page;
        page-break-inside: avoid;
        break-inside: avoid;
        overflow: hidden;
      }

      /* Force background colors in print */
      * {
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
    }
  </style>
</head>
<body>

  <!-- Floating Screen Control Bar -->
  <div class="screen-control-bar">
    <div class="title-group">
      <h1>🖨️ MODUL MATERI INTI &amp; PEMBAHASAN SAS KELAS 2 SD (MAUPINTAR)</h1>
      <p>Format Resmi Siap Cetak A4 · Maksimal 2 Halaman per Mata Pelajaran · Standar Kurikulum Merdeka Kemendikbudristek</p>
    </div>

    <div class="screen-btn-group">
      <button type="button" onclick="window.print()" class="btn-action btn-emerald">
        <span>🖨️ CETAK SEKARANG / SIMPAN SEBAGAI PDF</span>
      </button>
      <div class="screen-tip">
        💡 Tips: Pada dialog cetak, centang <strong>"Background graphics"</strong> agar warna dan tabel tercetak tajam.
      </div>
    </div>
  </div>

  <!-- Document Pages Container -->
  <div class="print-canvas">
    ${pagesHtml}
  </div>

</body>
</html>`;
}

/**
 * Triggers automatic download of the full print module HTML file to user's device
 */
export function downloadCompletePrintModule(
  guides: StudyGuide[],
  subjects: SubjectMeta[],
  customFilename?: string
): void {
  const htmlContent = generateFullPrintModuleHtml(guides, subjects);
  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const filename =
    customFilename || `Buku_Modul_Lengkap_Materi_SAS_${guides.length}Mapel_Kelas2_SD_MauPintar.html`;

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();

  setTimeout(() => {
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 1500);
}

/**
 * Triggers automatic download of a single subject print module HTML file (strictly 2 pages)
 */
export function downloadSingleSubjectPrintModule(
  guide: StudyGuide,
  subject: SubjectMeta
): void {
  const htmlContent = generateFullPrintModuleHtml([guide], [subject], subject.id);
  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const filename = `Modul_Materi_SAS_${subject.id.toUpperCase()}_Kelas2_MauPintar_2Halaman.html`;

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();

  setTimeout(() => {
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, 1500);
}

/**
 * Opens a print-ready new browser window/tab and automatically triggers print dialog
 */
export function printModuleDirectly(
  guides: StudyGuide[],
  subjects: SubjectMeta[],
  singleSubjectId?: SubjectId
): void {
  const htmlContent = generateFullPrintModuleHtml(guides, subjects, singleSubjectId);
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.open();
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 500);
  }
}
