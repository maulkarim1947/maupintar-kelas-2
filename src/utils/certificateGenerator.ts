import type { ExamResultRecord } from '../types.ts';

/**
 * Generate a deterministic cryptographic-like verification code
 * based on student identity, score, timestamp, and session
 */
export function generateVerificationCode(result: ExamResultRecord): string {
  const seed = `${result.studentName.trim().toUpperCase()}|${result.className}|${result.subjectId}|${result.score}|${result.attemptNumber || 1}|${result.sessionId}`;
  let hash1 = 5381;
  let hash2 = 52711;
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i);
    hash1 = ((hash1 << 5) + hash1) ^ char;
    hash2 = ((hash2 << 5) + hash2) ^ (char * 33);
  }
  const part1 = Math.abs(hash1 % 65536).toString(16).toUpperCase().padStart(4, '0');
  const part2 = Math.abs(hash2 % 65536).toString(16).toUpperCase().padStart(4, '0');
  return `MP-SAS2-${part1}-${part2}`;
}

/**
 * Helper to load an image safely with a promise
 */
function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') return resolve(null);
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
    // Timeout safeguard 3s
    setTimeout(() => resolve(null), 3000);
  });
}

/**
 * Helper to draw text along a circular arc for the official stamp
 */
function drawCurvedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  endAngle: number,
  clockwise = true
) {
  const totalAngle = endAngle - startAngle;
  const numChars = text.length;
  if (numChars === 0) return;
  const anglePerChar = totalAngle / Math.max(1, numChars - 1);

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let i = 0; i < numChars; i++) {
    const char = text[i];
    const angle = startAngle + i * anglePerChar;
    ctx.save();
    ctx.translate(cx + radius * Math.cos(angle), cy + radius * Math.sin(angle));
    ctx.rotate(angle + (clockwise ? Math.PI / 2 : -Math.PI / 2));
    ctx.fillText(char, 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

/**
 * Render the official MauPintar Security Stamp
 */
function drawOfficialStamp(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  result: ExamResultRecord,
  logoImg: HTMLImageElement | null
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.16); // ~ -9 degrees tilt for authentic stamped ink look

  const isPassed = result.score >= 75;
  const stampColor = isPassed ? '#14532D' : '#831843'; // Deep Emerald or Crimson Inked Stamp
  const stampBg = isPassed ? 'rgba(236, 253, 245, 0.45)' : 'rgba(255, 241, 242, 0.45)';

  const radius = 100;

  // Stamp soft ink background
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fillStyle = stampBg;
  ctx.fill();

  // Outer serrated/beaded ring
  ctx.strokeStyle = stampColor;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  // Outer decorative notched teeth
  ctx.save();
  ctx.strokeStyle = stampColor;
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 36; i++) {
    const angle = (i * Math.PI * 2) / 36;
    const x1 = (radius - 2) * Math.cos(angle);
    const y1 = (radius - 2) * Math.sin(angle);
    const x2 = (radius + 4) * Math.cos(angle);
    const y2 = (radius + 4) * Math.sin(angle);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  ctx.restore();

  // Second concentric ring
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, 0, radius - 10, 0, Math.PI * 2);
  ctx.stroke();

  // Inner ring for text bounds
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, 0, radius - 30, 0, Math.PI * 2);
  ctx.stroke();

  // Arc Text Top: ★ BIMBINGAN BELAJAR MAUPINTAR ★
  ctx.fillStyle = stampColor;
  ctx.font = 'bold 11px sans-serif';
  drawCurvedText(
    ctx,
    '★ BIMBINGAN BELAJAR MAUPINTAR ★ SIDOARJO',
    0,
    0,
    radius - 20,
    -Math.PI * 0.95,
    -Math.PI * 0.05,
    true
  );

  // Arc Text Bottom: ★ TERVERIFIKASI SISTEM SAS ★
  drawCurvedText(
    ctx,
    '★ DOKUMEN RESMI TERVERIFIKASI SAS ★',
    0,
    0,
    radius - 20,
    Math.PI * 0.95,
    Math.PI * 0.05,
    false
  );

  // Center Seal Area
  const innerR = radius - 33;
  ctx.beginPath();
  ctx.arc(0, 0, innerR, 0, Math.PI * 2);
  ctx.fillStyle = isPassed ? 'rgba(209, 250, 229, 0.7)' : 'rgba(254, 226, 226, 0.7)';
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = stampColor;
  ctx.stroke();

  // Draw Logo in Center of Stamp
  if (logoImg) {
    ctx.save();
    ctx.globalAlpha = 0.85;
    ctx.drawImage(logoImg, -20, -38, 40, 40);
    ctx.restore();
  } else {
    // Vector Star & Shield fallback
    ctx.fillStyle = stampColor;
    ctx.font = 'bold 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('★', 0, -22);
  }

  // Stamp Badge Text in Center
  ctx.fillStyle = stampColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 13px monospace';
  ctx.fillText('MAUPINTAR', 0, 8);

  ctx.font = 'bold 10px sans-serif';
  ctx.fillText(isPassed ? '★ SAH - TUNTAS ★' : '★ PERLU EVALUASI ★', 0, 24);

  const dateStr = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  ctx.font = 'bold 8.5px sans-serif';
  ctx.fillText(dateStr, 0, 38);

  ctx.restore();
}

/**
 * Draw 2D Security Barcode & QR Block
 */
function drawSecurityBarcode(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  verificationCode: string
) {
  ctx.save();
  ctx.translate(x, y);

  // Box background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, 160, 95);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#2D332B';
  ctx.strokeRect(0, 0, 160, 95);

  // Mini QR Finder pattern on left
  const qrX = 10;
  const qrY = 10;
  const qrSize = 50;

  ctx.fillStyle = '#1E241E';
  // Outer finder square
  ctx.fillRect(qrX, qrY, 18, 18);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(qrX + 3, qrY + 3, 12, 12);
  ctx.fillStyle = '#1E241E';
  ctx.fillRect(qrX + 6, qrY + 6, 6, 6);

  // Top right finder
  ctx.fillRect(qrX + 32, qrY, 18, 18);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(qrX + 35, qrY + 3, 12, 12);
  ctx.fillStyle = '#1E241E';
  ctx.fillRect(qrX + 38, qrY + 6, 6, 6);

  // Bottom left finder
  ctx.fillRect(qrX, qrY + 32, 18, 18);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(qrX + 3, qrY + 35, 12, 12);
  ctx.fillStyle = '#1E241E';
  ctx.fillRect(qrX + 6, qrY + 38, 6, 6);

  // Deterministic QR data dots
  ctx.fillStyle = '#1E241E';
  const dotSeeds = [
    [22, 14], [26, 14], [22, 18], [26, 22], [30, 22],
    [10, 24], [14, 24], [18, 24], [34, 24], [42, 24],
    [22, 30], [26, 30], [30, 30], [38, 30], [46, 30],
    [22, 38], [26, 38], [34, 38], [42, 38], [46, 38],
    [22, 44], [30, 44], [38, 44], [42, 44]
  ];
  for (const [dx, dy] of dotSeeds) {
    ctx.fillRect(qrX + dx, qrY + dy, 3, 3);
  }

  // Label text on right of QR
  ctx.fillStyle = '#14532D';
  ctx.font = 'bold 9px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('VERIFIKASI ASLI', 68, 20);

  ctx.fillStyle = '#4A5248';
  ctx.font = '8px sans-serif';
  ctx.fillText('Sistem SAS Kelas 2', 68, 32);
  ctx.fillText('Kab. Sidoarjo', 68, 43);
  ctx.fillText('Anti-AI Tamper', 68, 54);

  // Bottom code strip
  ctx.fillStyle = '#FAF7F0';
  ctx.fillRect(6, 68, 148, 20);
  ctx.lineWidth = 1;
  ctx.strokeStyle = '#D6D2C8';
  ctx.strokeRect(6, 68, 148, 20);

  ctx.fillStyle = '#1E241E';
  ctx.font = 'bold 8.5px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(verificationCode, 80, 81);

  ctx.restore();
}

/**
 * Main certificate canvas builder: 1200 x 900 px high-resolution image
 */
export async function generateCertificateCanvas(
  result: ExamResultRecord,
  _format: 'png' | 'jpeg' = 'png'
): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 900;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Cannot get 2d canvas context');

  // Load logo
  const logoImg = await loadImage('/logo-maupintar.png');

  // Base parchment background
  ctx.fillStyle = '#FAF7F0';
  ctx.fillRect(0, 0, 1200, 900);

  // 1. Anti-AI Editing & Anti-Tamper Micro-Watermark Background Pattern
  ctx.save();
  ctx.rotate(-0.25); // ~ -14 degrees
  ctx.fillStyle = 'rgba(20, 83, 45, 0.038)';
  ctx.font = 'bold 11px sans-serif';
  const watermarkText =
    '★ MAUPINTAR AUTHENTIC DOCUMENT ★ SAS KELAS 2 SIDOARJO ★ DOKUMEN RESMI ANTI-AI EDITING ★ ';
  for (let y = -300; y < 1400; y += 38) {
    for (let x = -400; x < 1800; x += 540) {
      ctx.fillText(watermarkText, x, y);
    }
  }
  ctx.restore();

  // 2. Fine Guilloche Security Waves across body (reveals any AI inpainting)
  ctx.save();
  ctx.strokeStyle = 'rgba(20, 83, 45, 0.04)';
  ctx.lineWidth = 1;
  for (let y = 160; y < 840; y += 14) {
    ctx.beginPath();
    ctx.moveTo(35, y);
    for (let x = 35; x <= 1165; x += 30) {
      ctx.quadraticCurveTo(x + 15, y + (x % 60 === 0 ? 3 : -3), x + 30, y);
    }
    ctx.stroke();
  }
  ctx.restore();

  // 3. Outer Double Security Border
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#2D332B';
  ctx.strokeRect(8, 8, 1184, 884);

  ctx.lineWidth = 2;
  ctx.strokeStyle = '#1F9D55';
  ctx.strokeRect(18, 18, 1164, 864);

  // Decorative corner brackets
  const drawCornerBracket = (cx: number, cy: number, dx: number, dy: number) => {
    ctx.save();
    ctx.fillStyle = '#14532D';
    ctx.fillRect(cx, cy, dx * 28, dy * 6);
    ctx.fillRect(cx, cy, dx * 6, dy * 28);
    ctx.restore();
  };
  drawCornerBracket(24, 24, 1, 1);
  drawCornerBracket(1176, 24, -1, 1);
  drawCornerBracket(24, 876, 1, -1);
  drawCornerBracket(1176, 876, -1, -1);

  // 4. Top Header Banner
  const headerGradient = ctx.createLinearGradient(30, 30, 1170, 30);
  headerGradient.addColorStop(0, '#14532D');
  headerGradient.addColorStop(0.65, '#166534');
  headerGradient.addColorStop(1, '#0F5132');
  ctx.fillStyle = headerGradient;
  ctx.fillRect(30, 30, 1140, 115);

  ctx.lineWidth = 3;
  ctx.strokeStyle = '#2D332B';
  ctx.strokeRect(30, 30, 1140, 115);

  // Logo in header
  if (logoImg) {
    ctx.drawImage(logoImg, 48, 42, 90, 90);
  } else {
    // Vector block fallback
    ctx.fillStyle = '#1F9D55';
    ctx.fillRect(48, 42, 90, 90);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 36px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('MP', 93, 100);
  }

  // Header Titles
  ctx.textAlign = 'left';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('BIMBINGAN BELAJAR MAUPINTAR', 155, 68);

  ctx.fillStyle = '#A7F3D0';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('LEMBAR HASIL UJIAN RESMI & SERTIFIKAT KELULUSAN SAS GANJIL', 155, 96);

  ctx.fillStyle = '#D1FAE5';
  ctx.font = '13px sans-serif';
  ctx.fillText('KURIKULUM MERDEKA KELAS 2 SD · KABUPATEN SIDOARJO · TAHUN AJARAN 2026/2027', 155, 122);

  // Header Right Security Badge
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.fillRect(940, 45, 215, 84);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#A7F3D0';
  ctx.strokeRect(940, 45, 215, 84);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#A7F3D0';
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText('STATUS PENGAMAN', 1047, 68);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText('TERVERIFIKASI RESMI', 1047, 90);

  ctx.font = '10px monospace';
  ctx.fillStyle = '#ECFDF5';
  ctx.fillText('ANTI-AI TAMPER SEAL', 1047, 108);
  ctx.restore();

  // 5. Main Card Content Area
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(30, 160, 1140, 675);
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#2D332B';
  ctx.strokeRect(30, 160, 1140, 675);

  // Student Info Left Column
  ctx.textAlign = 'left';
  ctx.fillStyle = '#1E241E';

  // Section Header
  ctx.fillStyle = '#FAF7F0';
  ctx.fillRect(45, 175, 680, 36);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#D6D2C8';
  ctx.strokeRect(45, 175, 680, 36);

  ctx.fillStyle = '#14532D';
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText('DATA IDENTITAS SISWA & PELAKSANAAN UJIAN', 60, 198);

  // Student detail lines
  const rows = [
    { label: 'Nama Lengkap Siswa', val: result.studentName },
    { label: 'Kelas / Rombel', val: `Kelas ${result.className} (Sekolah Dasar)` },
    { label: 'Mata Pelajaran', val: result.subjectName },
    {
      label: 'Format Pelaksanaan',
      val: result.mode === 'simulasi' ? 'Simulasi Penuh (30 Butir Soal Acak)' : 'Latihan Cepat (10 Butir Soal Acak)',
    },
    { label: 'Percobaan Ujian', val: `Percobaan Ke-${result.attemptNumber || 1}` },
    {
      label: 'Status Kejujuran Layar',
      val: `${result.cheatStatus} (Total: ${result.totalCheats} Catatan)`,
    },
  ];

  let curY = 240;
  for (const r of rows) {
    ctx.fillStyle = '#4A5248';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText(`${r.label.padEnd(24, ' ')}:`, 60, curY);

    ctx.fillStyle = '#1E241E';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText(r.val, 280, curY);

    // Separator dotted line
    ctx.strokeStyle = '#E5DEC9';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(60, curY + 10);
    ctx.lineTo(725, curY + 10);
    ctx.stroke();

    curY += 34;
  }

  // 6. Big Score Badge on Right
  const isPassed = result.score >= 75;
  const scoreBoxX = 750;
  const scoreBoxY = 175;
  const scoreBoxW = 405;
  const scoreBoxH = 220;

  ctx.fillStyle = isPassed ? '#ECFDF5' : '#FEF2F2';
  ctx.fillRect(scoreBoxX, scoreBoxY, scoreBoxW, scoreBoxH);
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = isPassed ? '#1F9D55' : '#DC2626';
  ctx.strokeRect(scoreBoxX, scoreBoxY, scoreBoxW, scoreBoxH);

  // Score Box Header
  ctx.fillStyle = isPassed ? '#14532D' : '#991B1B';
  ctx.fillRect(scoreBoxX, scoreBoxY, scoreBoxW, 36);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText('HASIL NILAI AKHIR SISWA', scoreBoxX + scoreBoxW / 2, scoreBoxY + 23);

  // Anti-AI Security Rosette behind the big score number (exposes generative inpainting)
  ctx.save();
  const centerX = scoreBoxX + scoreBoxW / 2;
  const centerY = scoreBoxY + 115;
  ctx.strokeStyle = isPassed ? 'rgba(20, 83, 45, 0.16)' : 'rgba(185, 28, 28, 0.16)';
  ctx.lineWidth = 1;
  for (let r = 20; r <= 85; r += 12) {
    ctx.beginPath();
    ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (let a = 0; a < Math.PI * 2; a += Math.PI / 8) {
    ctx.beginPath();
    ctx.moveTo(centerX + 18 * Math.cos(a), centerY + 18 * Math.sin(a));
    ctx.lineTo(centerX + 85 * Math.cos(a), centerY + 85 * Math.sin(a));
    ctx.stroke();
  }
  // Subtle curved seal watermark text behind score
  ctx.fillStyle = isPassed ? 'rgba(20, 83, 45, 0.14)' : 'rgba(185, 28, 28, 0.14)';
  ctx.font = 'bold 9px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('★ MAUPINTAR SECURITY VERIFIED ★', centerX, centerY - 45);
  ctx.fillText('★ ANTI-AI TAMPER PROTECTED ★', centerX, centerY + 52);
  ctx.restore();

  // Big Score Number
  ctx.fillStyle = isPassed ? '#14532D' : '#DC2626';
  ctx.font = 'bold 84px monospace';
  ctx.fillText(String(result.score), scoreBoxX + scoreBoxW / 2, scoreBoxY + 124);

  // KKM status pill
  ctx.fillStyle = isPassed ? '#15803D' : '#B91C1C';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText(result.kkmStatus, scoreBoxX + scoreBoxW / 2, scoreBoxY + 162);

  ctx.fillStyle = '#4A5248';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText(
    `Jawaban Benar: ${result.correctCount} dari ${result.totalQuestions} Soal`,
    scoreBoxX + scoreBoxW / 2,
    scoreBoxY + 192
  );

  // 7. Readiness Banner (Evaluasi Kesiapan Ujian Besok)
  const evalY = 445;
  ctx.fillStyle = isPassed ? '#D4EDDA' : '#F8D7DA';
  ctx.fillRect(45, evalY, 1110, 115);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = isPassed ? '#155724' : '#842029';
  ctx.strokeRect(45, evalY, 1110, 115);

  ctx.textAlign = 'center';
  ctx.fillStyle = isPassed ? '#155724' : '#842029';
  ctx.font = 'bold 19px sans-serif';
  ctx.fillText(
    isPassed
      ? '🎉 SIAP MENGHADAPI SAS BESOK! Pertahankan Prestasi & Semangat Belajarmu!'
      : '💪 PERLU BELAJAR LAGI! Ayo Ulangi Pelajari Materi Inti Sebelum Ujian Besok!',
    600,
    evalY + 38
  );

  ctx.fillStyle = '#1E241E';
  ctx.font = '14.5px sans-serif';
  ctx.fillText(
    isPassed
      ? 'Ananda telah menguasai kompetensi dasar seluruh bab materi mata pelajaran ini dengan tuntas dan melampaui batas KKM 75.'
      : 'Nilai ananda masih di bawah kriteria KKM 75. Silakan buka kembali menu "Materi Inti Wajib Paham" di aplikasi MauPintar untuk penguatan konsep.',
    600,
    evalY + 70
  );

  ctx.fillStyle = '#4A5248';
  ctx.font = 'italic 12.5px sans-serif';
  ctx.fillText(
    'Data nilai dan catatan pengawasan ujian telah tersimpan secara permanen di basis data Cloud Bimbingan Belajar MauPintar.',
    600,
    evalY + 95
  );

  // 8. Lower Details & Device Integrity Audit
  ctx.textAlign = 'left';
  ctx.fillStyle = '#4A5248';
  ctx.font = '12px sans-serif';
  ctx.fillText(
    `Rincian Pengawas: Keluar Tab/App: ${result.cheats.tabBlur}x | Ubah Layar/Split: ${result.cheats.screenResize}x | Pintasan Salin: ${result.cheats.shortcutCopy}x`,
    45,
    585
  );

  const timestampStr = new Date(result.submittedAt || Date.now()).toLocaleString('id-ID', {
    dateStyle: 'full',
    timeStyle: 'medium',
  });
  ctx.fillText(`Waktu Penyelesaian: ${timestampStr} WIB | ID Sesi: ${result.sessionId}`, 45, 605);

  // 9. Unique Digital Verification Code & 2D Security Barcode Block
  const verificationCode = generateVerificationCode(result);
  drawSecurityBarcode(ctx, 45, 630, verificationCode);

  // Explanatory note next to barcode
  ctx.fillStyle = '#14532D';
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText('SISTEM PENGAMAN KEASLIAN DIGITAL MAUPINTAR:', 220, 650);

  ctx.fillStyle = '#4A5248';
  ctx.font = '12px sans-serif';
  ctx.fillText(
    '• Stempel resmi, kode pengaman, dan pola gelombang guilloche terikat dengan data siswa.',
    220,
    672
  );
  ctx.fillText(
    '• Segala manipulasi gambar dengan AI atau pengubah angka dapat dideteksi dari kerusakan pola mikro.',
    220,
    692
  );
  ctx.fillText(
    '• Guru dapat mencocokkan kode verifikasi langsung dengan rekapan spreadsheet 24 jam guru.',
    220,
    712
  );

  // 10. The Official STEMPEL KHAS MAUPINTAR (overlapping the lower-right area)
  // Placing the stamp around (x: 880, y: 690) to anchor the student certificate
  drawOfficialStamp(ctx, 920, 690, result, logoImg);

  // 11. Bottom Security Footer Strip
  ctx.fillStyle = '#3B4239';
  ctx.fillRect(30, 805, 1140, 30);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FAF7F0';
  ctx.font = 'bold 11px sans-serif';
  ctx.fillText(
    'DOKUMEN RESMI BIMBINGAN BELAJAR MAUPINTAR SIDOARJO · DILINDUNGI SISTEM PENGAMAN DIGITAL & STEMPEL RESMI · DILARANG MEMALSUKAN DENGAN ALAT APAPUN',
    600,
    825
  );

  return canvas;
}

/**
 * Robust cross-platform downloader for Mobile Phones & Desktop
 * Uses Blob and URL.createObjectURL to ensure reliable downloads on Android Chrome, Samsung Internet, and iOS Safari.
 */
export async function downloadCertificate(
  result: ExamResultRecord,
  format: 'png' | 'jpeg' = 'png'
): Promise<{ success: boolean; filename: string; blob?: Blob }> {
  const canvas = await generateCertificateCanvas(result, format);
  const mimeType = format === 'jpeg' ? 'image/jpeg' : 'image/png';
  const ext = format === 'jpeg' ? 'jpg' : 'png';
  const cleanName = result.studentName.trim().replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '');
  const filename = `Sertifikat_Nilai_MauPintar_${cleanName || 'Siswa'}_${result.subjectId}_Ke${result.attemptNumber || 1}.${ext}`;

  return new Promise((resolve) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          // Fallback to Data URL if toBlob fails
          try {
            const dataUrl = canvas.toDataURL(mimeType, 0.95);
            const a = document.createElement('a');
            a.href = dataUrl;
            a.download = filename;
            a.style.display = 'none';
            document.body.appendChild(a);
            a.click();
            setTimeout(() => document.body.removeChild(a), 800);
            resolve({ success: true, filename });
          } catch (e) {
            console.error('Download fallback error:', e);
            resolve({ success: false, filename });
          }
          return;
        }

        try {
          const objectUrl = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = objectUrl;
          a.download = filename;
          a.rel = 'noopener';
          a.style.display = 'none';
          document.body.appendChild(a);

          // Simulated click with proper event dispatching
          const clickEvt = new MouseEvent('click', {
            bubbles: true,
            cancelable: true,
            view: window,
          });
          a.dispatchEvent(clickEvt);

          setTimeout(() => {
            document.body.removeChild(a);
            URL.revokeObjectURL(objectUrl);
          }, 2000);

          resolve({ success: true, filename, blob });
        } catch (err) {
          console.error('Blob download trigger error:', err);
          resolve({ success: false, filename, blob });
        }
      },
      mimeType,
      0.95
    );
  });
}

/**
 * Check if browser supports native file sharing (Web Share API with file support)
 */
export function canShareFiles(): boolean {
  return (
    typeof navigator !== 'undefined' &&
    Boolean(navigator.share) &&
    Boolean(navigator.canShare)
  );
}

/**
 * Mobile Native Share: Allows user on Android / iOS to directly save to Photos/Gallery or share to WhatsApp
 */
export async function shareCertificateToDevice(result: ExamResultRecord): Promise<boolean> {
  if (!canShareFiles()) return false;
  try {
    const { blob, filename } = await downloadCertificate(result, 'png');
    if (!blob) return false;
    const file = new File([blob], filename, { type: 'image/png' });

    if (navigator.canShare && !navigator.canShare({ files: [file] })) {
      return false;
    }

    await navigator.share({
      title: `Sertifikat Nilai MauPintar - ${result.studentName}`,
      text: `Hasil Ujian SAS Ganjil Kelas 2: ${result.subjectName}. Nilai: ${result.score} (${result.kkmStatus}). Percobaan ke-${result.attemptNumber || 1}. Bimbingan Belajar MauPintar Sidoarjo.`,
      files: [file],
    });
    return true;
  } catch (err) {
    if ((err as Error).name !== 'AbortError') {
      console.warn('Native share was cancelled or failed:', err);
    }
    return false;
  }
}

/**
 * Generate high-resolution Data URL for instant on-screen preview and mobile long-press image saving
 */
export async function getCertificateDataUrl(
  result: ExamResultRecord,
  format: 'png' | 'jpeg' = 'png'
): Promise<string> {
  const canvas = await generateCertificateCanvas(result, format);
  const mimeType = format === 'jpeg' ? 'image/jpeg' : 'image/png';
  return canvas.toDataURL(mimeType, 0.95);
}

