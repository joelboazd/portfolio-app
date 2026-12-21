export function buildSvgAvatar(initials: string): string {
  const safe = String(initials).replace(/[<>&"']/g, '').slice(0, 3);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#171E2B"/><text x="50%" y="53%" dominant-baseline="middle" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="140" fill="#39BCFB">${safe}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function buildSvgPreview(label: string): string {
  const safe = String(label).replace(/[<>&"']/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#0C0F17"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-weight="700" font-size="30" fill="#39BCFB">${safe}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
