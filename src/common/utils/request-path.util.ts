export function getRequestPath(url: unknown): string {
  if (typeof url !== 'string') {
    return '/';
  }

  return url.split('?')[0] ?? '/';
}
