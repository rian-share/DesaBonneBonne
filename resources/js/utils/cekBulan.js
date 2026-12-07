export const isBulanIni = (updatedAt) => {
  if (!updatedAt) return false;

  const dateVal = new Date(updatedAt.replace(' ', 'T'));
  const now = new Date();

  return (
    dateVal.getFullYear() === now.getFullYear() &&
    dateVal.getMonth() === now.getMonth()
  );
};

