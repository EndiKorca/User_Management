export function toTitle(s: string) {
  return s.replace(/\s+/g, ' ').trim().replace(/(^|\s)\S/g, (t) => t.toUpperCase())
}
