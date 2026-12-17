import crypto from 'crypto';

export interface RazorpayConfig {
  keyId: string;
  keySecret: string;
  mode: 'test' | 'live';
  configured: boolean;
}

export function getRazorpayConfig(sourceEnv: Record<string, string | undefined> = process.env): RazorpayConfig {
  const keyId = String(sourceEnv.RAZORPAY_KEY_ID || '').trim();
  const keySecret = String(sourceEnv.RAZORPAY_KEY_SECRET || '').trim();
  const mode = String(sourceEnv.RAZORPAY_ENV || 'TEST').toUpperCase() === 'LIVE' ? 'live' : 'test';
  return { keyId, keySecret, mode, configured: Boolean(keyId && keySecret) };
}

export function verifyRazorpayPaymentSignature(orderId: string, paymentId: string, signature: string, secret: string): boolean {
  if (!orderId || !paymentId || !signature || !secret) return false;
  const expected = crypto.createHmac('sha256', secret).update(`${orderId}|${paymentId}`).digest('hex');
  const a = Buffer.from(expected, 'hex');
  let b: Buffer;
  try { b = Buffer.from(signature, 'hex'); } catch { return false; }
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
