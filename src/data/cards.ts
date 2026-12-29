export type CardCategory = "FRAGE" | "AUFGABE";

export interface Card {
  /** Feste, zweistellige ID – gehört dauerhaft zu genau diesem Text (QR-Codes!). */
  id: string;
  number: number;
  category: CardCategory;
  text: string;
}

// WICHTIG: Reihenfolge und Zuordnung niemals ändern oder mischen.
// Jede ID ist auf einen Becher-QR-Code gedruckt.
const ITEMS: ReadonlyArray<readonly [CardCategory, string]> = [
  ["FRAGE", "Mit wem hier im Raum würdest du am ehesten rummachen?"],
  ["FRAGE", "Was ist dein größter sexueller Turn-on?"],
  ["FRAGE", "Was war dein ungewöhnlichster Ort für einen Kuss?"],
  ["FRAGE", "Hast du schon einmal eine Nachricht verschickt und sofort bereut? Was stand drin?"],
  ["FRAGE", "Was ist deine heimliche Flirt-Schwäche?"],
  ["FRAGE", "Wer hier hat deiner Meinung nach den besten Blick drauf?"],
  ["FRAGE", "Was war dein peinlichster Flirtversuch?"],
  ["FRAGE", "Welche Eigenschaft macht jemanden für dich sofort attraktiv?"],
  ["FRAGE", "Hast du schon einmal mit jemandem geflirtet, obwohl du es nicht solltest?"],
  ["FRAGE", "Was ist das Mutigste, das du aus Liebe oder Lust getan hast?"],
  ["FRAGE", "Was ist deine größte Dating-Red-Flag?"],
  ["FRAGE", "Wurdest du schon einmal beim Knutschen erwischt?"],
  ["FRAGE", "Was war dein schlimmster Kuss?"],
  ["FRAGE", "Welche Fantasie würdest du dich kaum trauen laut auszusprechen?"],
  ["FRAGE", "Hast du schon einmal einen Crush auf eine Person aus deinem Freundeskreis gehabt?"],
  ["FRAGE", "Was ist für dich heißer: Blickkontakt oder eine freche Nachricht?"],
  ["FRAGE", "Was war die spontanste romantische Aktion, die du je gebracht hast?"],
  ["FRAGE", "Hast du schon einmal jemanden nur wegen seiner Stimme attraktiv gefunden?"],
  ["FRAGE", "Welche Person hier könnte dich am ehesten um den Finger wickeln?"],
  ["FRAGE", "Was ist dein absolut schlimmster Anmachspruch?"],
  ["AUFGABE", "Mach der Person gegenüber 10 Sekunden lang deinen verführerischsten Blick."],
  ["AUFGABE", "Flüstere der Person links einen möglichst frechen, aber netten Anmachspruch zu."],
  ["AUFGABE", "Gib der Person rechts ein ehrliches Kompliment, das ein bisschen knistert."],
  ["AUFGABE", "Erfinde einen zweideutigen Werbeslogan für den Becher vor dir."],
  ["AUFGABE", "Stell deinen besten Flirt-Move pantomimisch dar."],
  ["AUFGABE", "Lass die Gruppe deinen letzten harmlosen Flirt-Emoji erraten."],
  ["AUFGABE", "Sag einen Anmachspruch – so schlecht, dass er wieder gut ist."],
  ["AUFGABE", "Wähle jemanden aus und beschreibe dein perfektes erstes Date in einem Satz."],
  ["AUFGABE", "Erzähle eine peinliche Dating-Geschichte – oder trink einen Schluck."],
  ["AUFGABE", "Verrate eine Sache, die dich sofort schwach werden lässt – passen ist erlaubt."],
];

export const CARDS: ReadonlyArray<Card> = ITEMS.map(([category, text], index) => ({
  id: String(index + 1).padStart(2, "0"),
  number: index + 1,
  category,
  text,
}));

/** Macht aus "1", "01" oder "001" die feste ID "01"; null bei ungültiger Eingabe. */
export function normalizeCardId(raw: string): string | null {
  if (!/^\d{1,3}$/.test(raw)) return null;
  const n = Number(raw);
  if (n < 1 || n > CARDS.length) return null;
  return String(n).padStart(2, "0");
}

export function getCard(id: string): Card | undefined {
  return CARDS.find((card) => card.id === id);
}
