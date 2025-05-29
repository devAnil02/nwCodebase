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