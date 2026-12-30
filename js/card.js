export function parseCard(text) {
  const [word, hint = ''] = text.split('|').map(s => s.trim());
  return { word, hint };
}
