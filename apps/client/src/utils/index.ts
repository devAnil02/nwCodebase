export function formatDate(date: string) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  return formatter.format(new Date(date));
}

export function formatTime(date: string) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
  });
  return formatter.format(new Date(date));
}

export function formatDateTime(date: string) {
  return `${formatDate(date)} ${formatTime(date)}`;
}

export function generateStars(rating:number) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  let stars = '';

  // Add full stars
  for (let i = 0; i < fullStars; i++) {
    stars += '★';
  }

  // Add half star if needed
  if (hasHalfStar) {
    stars += '½';
  }

  // Add empty stars to complete 5 stars
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  for (let i = 0; i < emptyStars; i++) {
    stars += '☆';
  }

  return stars;
}


/**
 * Options for text slicing
 */
interface SliceOptions {
  /** Whether to preserve full words when slicing (default: true) */
  keepFullWords?: boolean;
  /** Ellipsis character(s) to use (default: '...') */
  ellipsis?: string;
}

/**
 * Slice text with ellipsis while optionally preserving full words
 * @param text Input text to slice
 * @param maxLength Maximum length before truncation
 * @param options Optional settings
 * @returns Sliced text with ellipsis
 */
export function sliceText(text: string = '', maxLength: number = 100, options: SliceOptions = {}): string {
  const { keepFullWords = true, ellipsis = '...' } = options;
  
  if (typeof text !== 'string') return '';
  if (text.length <= maxLength) return text;

  if (keepFullWords) {
    const sliced = text.substring(0, maxLength);
    const lastSpace = sliced.lastIndexOf(' ');
    
    if (lastSpace > 0) {
      return sliced.substring(0, lastSpace) + ellipsis;
    }
  }
  
  return text.substring(0, maxLength) + ellipsis;
}
