export const REWIND_START_YEAR = 2025;

export const getCurrentRewindYear = () => {
  const currentYear = new Date().getFullYear();

  return Math.max(
    REWIND_START_YEAR,
    currentYear - (currentYear > REWIND_START_YEAR + 1 ? 1 : 0)
  );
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
