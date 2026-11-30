/// <reference types="vite/client" />

/**
 * Utility to resolve static asset URLs safely across environments
 * Works for both local development ('/') and GitHub Pages subpath ('/consultoria/')
 */
export function getAssetUrl(path: string | undefined | null): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  // Strip leading slash or dot-slash
  const cleanPath = path.replace(/^\.?\//, '');
  // import.meta.env.BASE_URL is typically './' or '/consultoria/'
  const base = (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${cleanPath}`;
}
