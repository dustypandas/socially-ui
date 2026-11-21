export function isLocalApp(): boolean {
  return window.location.hostname === 'localhost';
}
