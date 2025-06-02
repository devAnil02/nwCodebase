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