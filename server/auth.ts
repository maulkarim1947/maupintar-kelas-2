import crypto from 'crypto';
import type { NextFunction, Request, Response } from 'express';
import { readStore, writeStore } from './storage.ts';

const EPHEMERAL_FALLBACK_KEY = crypto.randomBytes(32).toString('hex');

function getSigningKey(): string {
  const envSecret = (process.env.SESSION_SECRET || '').trim();
  if (envSecret) return envSecret;
  const envPass = (process.env.TEACHER_PASSCODE || '').trim();
  const pass = envPass || FIXED_TEACHER_PASSCODE;
  return crypto.createHash('sha256').update(`maupintar:${pass}`).digest('hex');
}

function sha256(value: string): Buffer {
  return crypto.createHash('sha256').update(value).digest();
}

const FIXED_TEACHER_PASSCODE = 'mausan9502';

function getEffectiveTeacherPasscode(): string {
  const envPass = (process.env.TEACHER_PASSCODE || '').trim();
  if (envPass.length > 0) return envPass;
  return FIXED_TEACHER_PASSCODE;
}

export function getPasscodeMode(): 'configured' {
  return 'configured';
}

export function verifyTeacherPasscode(candidate: string): boolean {
  const trimmed = candidate.trim();
  if (!trimmed) return false;
  const target = getEffectiveTeacherPasscode();
  return crypto.timingSafeEqual(sha256(trimmed), sha256(target));
}

export function claimInitialPasscode(_newPasscode: string): { ok: boolean; error?: string } {
  return { ok: false, error: 'Sandi guru sudah ditetapkan secara permanen.' };
}

export function issueTeacherToken(): { token: string; expiresAt: number } {
  const issuedAt = Date.now();
  const expiresAt = issuedAt + 1000 * 60 * 60 * 12; // 12 hours
  const payloadObj = { role: 'teacher', iat: issuedAt, exp: expiresAt };
  const payloadB64 = Buffer.from(JSON.stringify(payloadObj)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningKey())
    .update(payloadB64)
    .digest('base64url');
  return { token: `${payloadB64}.${sig}`, expiresAt };
}

export function verifyTeacherToken(token: string): boolean {
  if (!token || !token.includes('.')) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return false;

  const expectedSig = crypto
    .createHmac('sha256', getSigningKey())
    .update(payloadB64)
    .digest('base64url');

  const sigBuf = Buffer.from(sigB64);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return false;

  try {
    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    if (payload.role !== 'teacher') return false;
    if (!payload.exp || Date.now() > payload.exp) return false;
    return true;
  } catch {
    return false;
  }
}

export function requireTeacherAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Sesi guru diperlukan. Silakan masuk terlebih dahulu.' });
    return;
  }
  const token = authHeader.slice(7).trim();
  if (!verifyTeacherToken(token)) {
    res.status(401).json({ error: 'Token sesi guru tidak valid atau sudah kedaluwarsa.' });
    return;
  }
  next();
}
