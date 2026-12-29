export interface Rule {
  /** Feste, zweistellige ID – gehört dauerhaft zu genau dieser Regel (QR-Codes!). */
  id: string;
  number: number;
  title: string;
  text: string;
}

// WICHTIG: Reihenfolge und Zuordnung niemals ändern oder mischen.
// Jede ID ist auf einen Becher-QR-Code gedruckt.
const ITEMS: ReadonlyArray<readonly [title: string, text: string]> = [
  ["Jonas' Pech", "Jonas muss einen Schluck trinken."],
  ["Yannics Entscheidung", "Yannic bestimmt eine Person, die einen Schluck trinken muss."],
  ["Pano-Spezial", "Pano muss mit der schwachen Hand werfen. Verfehlt er, trinkt er."],
  ["Carinas Wahl", "Carina darf zwei Personen bestimmen, die miteinander anstoßen."],
  ["Marie hat das Sagen", "Marie verteilt zwei Schlücke an beliebige Personen."],
  ["Patrick unter Druck", "Patrick muss vor seinem nächsten Wurf einen Schluck trinken."],
  ["Jonas gegen Yannic", "Beide stoßen an und trinken jeweils einen Schluck."],
  ["Pano gegen Patrick", "Beide müssen mit der schwachen Hand werfen. Wer verfehlt, trinkt."],
  ["Carina gegen Marie", "Beide stoßen an. Die Person, die zuerst lacht, trinkt."],
  ["Alle gegen Patrick", "Alle dürfen Patrick einen Schluck zuweisen – maximal einen insgesamt."],
  ["Namenschaos", "Wer bis zum nächsten Treffer einen falschen Namen sagt, trinkt."],
  ["Teamstrafe", "Das Team des Werfers muss gemeinsam einen Schluck nehmen."],
  ["Becher-König", "Der Werfer darf bestimmen, wer für ihn einen Schluck trinkt."],
  ["Rückhand-Runde", "Der nächste Wurf muss mit der schwachen Hand erfolgen. Bei einem Treffer darf der Werfer einen Schluck verteilen."],
  ["Schluck im Doppelpack", "Werfer und Teampartner trinken jeweils einen Schluck."],
  ["Rache für Jonas", "Jonas darf einer Person einen Schluck zuweisen."],
  ["Pano bestimmt", "Pano wählt, welches Team beim nächsten Treffer trinken muss."],
  ["Carina & Marie", "Beide dürfen zusammen drei Schlücke an die Runde verteilen."],
  ["Yannic & Patrick", "Beide müssen anstoßen. Danach darf einer dem anderen eine Sonderregel geben."],
  ["Chaos-Runde", "Jeder muss mit der falschen Hand werfen, bis der nächste Becher getroffen wird."],
  ["Eigentor", "Der Werfer muss selbst einen Schluck trinken."],
  ["Teamstrafe", "Das gesamte gegnerische Team nimmt einen Schluck."],
  ["Rache", "Der letzte Spieler, der getroffen hat, muss trinken."],
  ["Doppeltes Pech", "Werfer und Teampartner nehmen jeweils einen Schluck."],
  ["Freie Auswahl", "Der Werfer darf bestimmen, wer trinken muss."],
  ["Alle gegen Jonas", "Jonas muss einen Schluck trinken."],
  ["Yannic hat Pech", "Yannic muss einen Schluck trinken."],
  ["Pano-Spezial", "Pano muss einen Schluck trinken und anschließend mit links werfen."],
  ["Carina entscheidet", "Carina bestimmt zwei Personen, die anstoßen müssen."],
  ["Marie gewinnt", "Marie darf zwei Schlücke an andere verteilen."],
  ["Patrick-Strafe", "Patrick muss einen Schluck trinken und den nächsten Wurf kommentieren."],
  ["König Jonas", "Alle trinken auf Jonas. Jonas darf bestimmen, wer anfängt."],
  ["Becher-Rache", "Das Team, das gerade getroffen wurde, darf einen Schluck verteilen."],
  ["Pechsträhne", "Der nächste Werfer muss vor seinem Wurf einen Schluck nehmen."],
  ["Trink-Duell", "Zwei Personen stoßen an und nehmen jeweils einen Schluck."],
  ["Teamwechsel", "Das gegnerische Team darf bestimmen, wer einen Schluck nimmt."],
  ["Dreifach-Pech", "Drei verschiedene Personen müssen jeweils einen Schluck nehmen."],
  ["Glück gehabt", "Der Werfer darf eine Person vor einer Trinkstrafe retten."],
  ["Alle trinken", "Jeder nimmt einen kleinen Schluck."],
  ["Schweigepflicht", "Wer bis zum nächsten Treffer spricht, muss einen Schluck nehmen."],
  ["Links ist schuld", "Die Person links vom Werfer muss einen Schluck nehmen."],
  ["Rechts ist schuld", "Die Person rechts vom Werfer muss einen Schluck nehmen."],
  ["Namensregel", "Wer seinen eigenen Namen sagt, muss trinken."],
  ["Verbotenes Wort", "Das Wort „Treffer“ ist bis zum nächsten Zug verboten. Wer es sagt, muss trinken."],
  ["Rückrunde", "Der Werfer muss mit der schwachen Hand werfen. Bei einem Treffer darf er einen Schluck verteilen."],
  ["Pokalrunde", "Das gegnerische Team trinkt auf den letzten Treffer."],
  ["Pano gegen Jonas", "Beide stoßen an und nehmen einen Schluck."],
  ["Carina gegen Marie", "Beide stoßen an und nehmen einen Schluck."],
  ["Yannic gegen Patrick", "Beide stoßen an und nehmen einen Schluck."],
  ["Finale", "Der Werfer bestimmt eine Person, die einen Schluck nimmt – oder verzichtet selbst auf eine Trinkstrafe."],
];

export const RULES: ReadonlyArray<Rule> = ITEMS.map(([title, text], index) => ({
  id: String(index + 1).padStart(2, "0"),
  number: index + 1,
  title,
  text,
}));

/** Macht aus "1", "01" oder "001" die feste ID "01"; null bei ungültiger Eingabe. */
export function normalizeRuleId(raw: string): string | null {
  if (!/^\d{1,3}$/.test(raw)) return null;
  const n = Number(raw);
  if (n < 1 || n > RULES.length) return null;
  return String(n).padStart(2, "0");
}

export function getRule(id: string): Rule | undefined {
  return RULES.find((rule) => rule.id === id);
}

/** Nachbar-IDs für die Vor/Zurück-Navigation; an den Enden gibt es keinen Nachbarn. */
export function getNeighbours(id: string): { prev: string | null; next: string | null } {
  const index = RULES.findIndex((rule) => rule.id === id);
  if (index < 0) return { prev: null, next: null };
  return {
    prev: RULES[index - 1]?.id ?? null,
    next: RULES[index + 1]?.id ?? null,
  };
}
