/** Tarif zakat mal: 2,5% dari harta yang memenuhi syarat. */
export const ZAKAT_RATE = 0.025;

/**
 * Jumlahkan nilai aset dari input form. Isian kosong, bukan angka, atau negatif
 * dihitung 0 agar satu isian salah tidak mengurangi total aset.
 */
export function totalAssets(values: Iterable<string | number>): number {
  let total = 0;
  for (const raw of values) {
    const n = typeof raw === "number" ? raw : parseFloat(raw);
    if (Number.isFinite(n) && n > 0) total += n;
  }
  return total;
}

export function calculateZakat(values: Iterable<string | number>): number {
  return totalAssets(values) * ZAKAT_RATE;
}
