export const SYRINGES = [
  { ml: 0.3, units: 30, label: "0.3 ml" },
  { ml: 0.5, units: 50, label: "0.5 ml" },
  { ml: 1, units: 100, label: "1.0 ml" },
] as const;

export function peptideMath(input: {
  peptideMg: number;
  waterMl: number;
  doseMcg: number;
  syringeUnits: number;
}) {
  const totalMcg = input.peptideMg * 1000;
  const concentration = input.waterMl > 0 ? totalMcg / input.waterMl : 0;
  const drawMl = concentration > 0 ? input.doseMcg / concentration : 0;
  const units = drawMl * 100;
  const barrel = input.syringeUnits > 0 ? (units / input.syringeUnits) * 100 : 0;
  const doses = input.doseMcg > 0 ? totalMcg / input.doseMcg : 0;
  return { concentration, drawMl, units, barrel, doses };
}
