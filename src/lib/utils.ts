type ClassValue = string | number | null | false | undefined;

/** Gabungkan className tanpa dependensi tambahan. */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(' ');
}
