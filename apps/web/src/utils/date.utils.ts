
export const getDefaultDeadline = (): string => {
  const date = new Date();
  date.setDate(date.getDate() + 7);
  return date.toISOString().split('T')[0];
};

export const formatDateToISO = (dateString: string): string => {
  return new Date(dateString).toISOString();
};

export const formatDateToReadable = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};
