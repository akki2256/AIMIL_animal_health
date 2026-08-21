export const DUMMY_OTP = "123456";
export const OTP_LENGTH = 6;
export const OTP_RESEND_SECONDS = 30;

export function normalizePhone(raw: string) {
  return raw.replace(/\D/g, "").slice(0, 10);
}

export function isValidIndianMobile(phone: string) {
  return /^[6-9]\d{9}$/.test(normalizePhone(phone));
}

export function formatPhoneDisplay(phone: string) {
  const p = normalizePhone(phone);
  if (p.length !== 10) return p;
  return `+91 ${p.slice(0, 5)} ${p.slice(5)}`;
}

export function maskPhone(phone: string) {
  const p = normalizePhone(phone);
  if (p.length !== 10) return phone;
  return `+91 ${p.slice(0, 2)}•••••${p.slice(7)}`;
}
