import { describe, expect, it } from "vitest";
import { parseQuick, summarize, type Tx } from "../lib/finance";

const base = { payment: "Pix", description: "x", essential: true } as const;
const txs: Tx[] = [
  { ...base, id: "1", date: "2026-11-05", type: "ganho", category: "Salário CLT", amount: 1000, essential: null },
  { ...base, id: "2", date: "2026-11-06", type: "fixa", category: "Moradia", amount: 400 },
  { ...base, id: "3", date: "2026-11-07", type: "variavel", category: "Lazer & Passeios", amount: 100, essential: false },
  { ...base, id: "4", date: "2026-10-07", type: "variavel", category: "Lazer & Passeios", amount: 999 },
];

describe("summarize", () => {
  it("sobra = entradas - fixas - variáveis do mês", () => {
    const s = summarize(txs, "2026-11");
    expect(s.balance).toBe(500);
    expect(s.savingsRate).toBe(0.5);
  });
});

describe("parseQuick", () => {
  it("lê valor, categoria e forma de pagamento", () => {
    const t = parseQuick("uber 25,90 no crédito", "2026-12-01");
    expect(t?.amount).toBe(25.9);
    expect(t?.category).toBe("Uber & Corridas");
    expect(t?.payment).toBe("Cartão de Crédito");
  });
});
