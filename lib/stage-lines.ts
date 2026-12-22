/* "WC 2026 Final" prints as two lines: the event, then the round. */
export function stageLines(stage: string) {
  return stage.replace(/ ((?:Semi-|Quarter-)?final)$/i, "\n$1");
}
