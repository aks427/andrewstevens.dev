export const site = {
  title: 'Andrew Stevens | Dev Site',
  url: 'https://andrewstevens.dev',
};

/** Matches Gatsby / moment formatString: "DD MMMM, YYYY" */
export function formatDate(date: Date) {
  const day = String(date.getUTCDate()).padStart(2, '0');
  const month = date.toLocaleDateString('en-GB', { month: 'long', timeZone: 'UTC' });
  const year = date.getUTCFullYear();
  return `${day} ${month}, ${year}`;
}

/** Gatsby remark timeToRead uses ~265 words per minute. */
export function readingTime(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 265));
}

/** Gatsby transformer-remark default excerpt pruneLength is 140 characters. */
export function excerpt(text: string, length = 140) {
  const plain = text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^[>\-*+]\s+/gm, '')
    .replace(/[*_`]/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (plain.length <= length) {
    return plain;
  }

  const sliced = plain.slice(0, length);
  const cut = sliced.replace(/\s+\S*$/, '');
  return `${cut}…`;
}
