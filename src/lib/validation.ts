// src/lib/validation.ts

export function isEmail(v: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export const passwordRules = {
  minLen:  (v: string) => v.length >= 8,
  lower:   (v: string) => /[a-z]/.test(v),
  upper:   (v: string) => /[A-Z]/.test(v),
  digit:   (v: string) => /[0-9]/.test(v),
  symbol:  (v: string) => /[^A-Za-z0-9]/.test(v)
};

export function passwordOk(v: string): boolean {
  return passwordRules.minLen(v) && passwordRules.lower(v) && passwordRules.upper(v) && passwordRules.digit(v) && passwordRules.symbol(v);
}
