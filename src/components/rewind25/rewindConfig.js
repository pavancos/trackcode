export const REWIND_START_YEAR = 2025;

export const getCurrentRewindYear = () => {
  const now = new Date();
  const latestYear = now.getFullYear() - (now.getMonth() === 11 ? 0 : 1);

  return Math.max(REWIND_START_YEAR, latestYear);
};

export const getRewindPath = (year, story = false) =>
  `/rewind/${year}${story ? '/story' : ''}`;

export const resolveRewindYear = year => {
  const parsedYear = Number(year);

  if (Number.isInteger(parsedYear) && parsedYear >= REWIND_START_YEAR) {
    return parsedYear;
  }

  return getCurrentRewindYear();
};
