import { describe, expect, it } from "vitest";
import { RULES, getNeighbours, getRule, normalizeRuleId } from "../data/rules";

describe("Regeln", () => {
  it("hat genau 50 Regeln mit festen IDs 01–50 in Reihenfolge", () => {
    expect(RULES.map((r) => r.id)).toEqual(
      Array.from({ length: 50 }, (_, i) => String(i + 1).padStart(2, "0")),
    );
  });

  it("IDs gehören fest zu Titel und Text", () => {
    expect(getRule("01")).toMatchObject({
      title: "Jonas' Pech",
      text: "Jonas muss einen Schluck trinken.",
    });
    expect(getRule("14")).toMatchObject({
      title: "Rückhand-Runde",
      text: "Der nächste Wurf muss mit der schwachen Hand erfolgen. Bei einem Treffer darf der Werfer einen Schluck verteilen.",
    });
    expect(getRule("22")).toMatchObject({
      title: "Teamstrafe",
      text: "Das gesamte gegnerische Team nimmt einen Schluck.",
    });
    expect(getRule("44")).toMatchObject({
      title: "Verbotenes Wort",
      text: "Das Wort „Treffer“ ist bis zum nächsten Zug verboten. Wer es sagt, muss trinken.",
    });
    expect(getRule("50")).toMatchObject({
      title: "Finale",
      text: "Der Werfer bestimmt eine Person, die einen Schluck nimmt – oder verzichtet selbst auf eine Trinkstrafe.",
    });
  });

  it("normalisiert IDs und lehnt ungültige ab", () => {
    expect(normalizeRuleId("1")).toBe("01");
    expect(normalizeRuleId("07")).toBe("07");
    expect(normalizeRuleId("50")).toBe("50");
    expect(normalizeRuleId("0")).toBeNull();
    expect(normalizeRuleId("51")).toBeNull();
    expect(normalizeRuleId("abc")).toBeNull();
  });

  it("Vor/Zurück führt zur Nachbar-Regel und endet bei 01 und 50", () => {
    expect(getNeighbours("01")).toEqual({ prev: null, next: "02" });
    expect(getNeighbours("25")).toEqual({ prev: "24", next: "26" });
    expect(getNeighbours("50")).toEqual({ prev: "49", next: null });
  });
});
