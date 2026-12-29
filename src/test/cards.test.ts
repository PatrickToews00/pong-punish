import { describe, expect, it } from "vitest";
import { CARDS, getCard, normalizeCardId } from "../data/cards";

describe("Karten", () => {
  it("hat genau 30 Karten mit festen IDs 01–30 in Reihenfolge", () => {
    expect(CARDS.map((c) => c.id)).toEqual(
      Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(2, "0")),
    );
  });

  it("1–20 sind FRAGE, 21–30 sind AUFGABE", () => {
    expect(CARDS.slice(0, 20).every((c) => c.category === "FRAGE")).toBe(true);
    expect(CARDS.slice(20).every((c) => c.category === "AUFGABE")).toBe(true);
  });

  it("IDs gehören fest zu ihrem Text", () => {
    expect(getCard("01")?.text).toBe("Mit wem hier im Raum würdest du am ehesten rummachen?");
    expect(getCard("16")?.text).toBe(
      "Was ist für dich heißer: Blickkontakt oder eine freche Nachricht?",
    );
    expect(getCard("21")?.text).toBe(
      "Mach der Person gegenüber 10 Sekunden lang deinen verführerischsten Blick.",
    );
    expect(getCard("30")?.text).toBe(
      "Verrate eine Sache, die dich sofort schwach werden lässt – passen ist erlaubt.",
    );
  });

  it("normalisiert IDs und lehnt ungültige ab", () => {
    expect(normalizeCardId("1")).toBe("01");
    expect(normalizeCardId("07")).toBe("07");
    expect(normalizeCardId("30")).toBe("30");
    expect(normalizeCardId("0")).toBeNull();
    expect(normalizeCardId("31")).toBeNull();
    expect(normalizeCardId("abc")).toBeNull();
  });
});
