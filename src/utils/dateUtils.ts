export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  // Check if today
  const today = new Date();
  if (date.toDateString() === today.toDateString()) {
    return 'Today';
  }
  // Check if yesterday
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  if (date.toDateString() === yesterday.toDateString()) {
    return 'Yesterday';
  }
  // Otherwise return formatted date
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};