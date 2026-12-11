export function trimString(value: string): string {
  return value.trim();
}

export function normalizeEmail(email: string): string {
  return trimString(email).toLowerCase();
}
