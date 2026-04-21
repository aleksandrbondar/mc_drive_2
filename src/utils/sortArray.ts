export function sortArray<T>(array: T[], key: keyof T, ascending: boolean = true): T[] {
  return [...array].sort((a, b) => {
    const aValue = a[key];
    const bValue = b[key];

    if (aValue < bValue) {
      return ascending ? -1 : 1;
    }
    if (aValue > bValue) {
      return ascending ? 1 : -1;
    }
    return 0;
  });
}

