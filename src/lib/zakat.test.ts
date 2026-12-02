import { describe, expect, it } from "vitest";
import { ZAKAT_RATE, calculateZakat, totalAssets } from "./zakat";

describe("totalAssets", () => {
  it("menjumlahkan isian form berupa string", () => {
    expect(totalAssets(["1000", "250.5", "0"])).toBeCloseTo(1250.5);
  });

  it("mengabaikan isian kosong, bukan angka, dan negatif", () => {
    expect(totalAssets(["", "abc", "-500", "200", Number.NaN, Infinity])).toBe(200);
  });
});

describe("calculateZakat", () => {
  it("memakai tarif 2,5%", () => {
    expect(ZAKAT_RATE).toBe(0.025);
    expect(calculateZakat(["10000", "30000"])).toBeCloseTo(1000);
  });

  it("menghasilkan 0 bila tidak ada aset", () => {
    expect(calculateZakat([])).toBe(0);
  });
});
