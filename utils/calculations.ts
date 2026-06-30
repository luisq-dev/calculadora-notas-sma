export const CORTE_WEIGHT = 0.20;
export const PARCIAL_WEIGHT = 0.40;
export const MAX_NOTE = 5.0;
export const MIN_PASS = 3.0;

export function calculateFinalNote(
  corte1: number,
  corte2: number,
  corte3: number,
  parcial: number
): { finalNote: number; details: { corte1Aport: number; corte2Aport: number; corte3Aport: number; cortesSum: number; parcialAport: number } } {
  const corte1Aport = round(corte1 * CORTE_WEIGHT);
  const corte2Aport = round(corte2 * CORTE_WEIGHT);
  const corte3Aport = round(corte3 * CORTE_WEIGHT);
  const cortesSum = round(corte1Aport + corte2Aport + corte3Aport);
  const parcialAport = round(parcial * PARCIAL_WEIGHT);
  const finalNote = round(cortesSum + parcialAport);

  return {
    finalNote,
    details: {
      corte1Aport,
      corte2Aport,
      corte3Aport,
      cortesSum,
      parcialAport,
    },
  };
}

export function calculateNeededPartial(
  corte1: number,
  corte2: number,
  corte3: number,
  target: number
): number {
  const cortesSum = (corte1 + corte2 + corte3) * CORTE_WEIGHT;
  const needed = round((target - cortesSum) / PARCIAL_WEIGHT);
  return round(needed);
}

export function getNoteColor(note: number): string {
  if (note < 3.0) return '#DC2626';
  if (note < 4.0) return '#F97316';
  if (note < 4.6) return '#2563EB';
  return '#16A34A';
}

export function getNoteColorDark(note: number): string {
  if (note < 3.0) return '#EF4444';
  if (note < 4.0) return '#FB923C';
  if (note < 4.6) return '#60A5FA';
  return '#4ADE80';
}

function round(value: number, decimals: number = 2): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}
