export function pluralizeWykonawca(count: number): string {
  if (count === 1) return "wykonawca";

  const mod10 = count % 10;
  const mod100 = count % 100;

  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return "wykonawcy";
  }

  return "wykonawców";
}
