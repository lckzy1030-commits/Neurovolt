export const BODY_MARKERS: Array<{
  id: string;
  slot: string;
  short: string;
  position: [number, number, number];
  color: string;
  side: "left" | "right";
  ly: number;
}> = [
  { id: "nervous", slot: "S1", short: "SYST. NERVEUX", position: [0, 0.96, 0.02], color: "#29f1ff", side: "left", ly: 70 },
  { id: "endocrine", slot: "S4", short: "SYST. ENDOCRIN", position: [0.0, 0.78, 0.04], color: "#ffb800", side: "left", ly: 150 },
  { id: "circulatory", slot: "S3", short: "SYST. CIRCULAT", position: [-0.02, 0.46, 0.06], color: "#fb7185", side: "left", ly: 230 },
  { id: "heart", slot: "O1", short: "CŒUR", position: [-0.055, 0.46, 0.05], color: "#fb7185", side: "left", ly: 268 },
  { id: "digestive", slot: "S2", short: "SYST. DIGESTIF", position: [0.02, 0.18, 0.06], color: "#fb923c", side: "left", ly: 360 },
  { id: "kidneys", slot: "O5", short: "REINS", position: [-0.1, 0.26, -0.05], color: "#38bdf8", side: "left", ly: 430 },
  { id: "liver", slot: "O2", short: "FOIE", position: [0.1, 0.34, 0.04], color: "#f59e0b", side: "right", ly: 210 },
  { id: "stomach", slot: "O3", short: "ESTOMAC", position: [-0.04, 0.36, 0.07], color: "#f97316", side: "right", ly: 270 },
  { id: "intestines", slot: "O4", short: "INTESTINS", position: [0.0, 0.14, 0.05], color: "#fb923c", side: "right", ly: 340 },
  { id: "adipose", slot: "O6", short: "TISSU ADIPEUX", position: [0.0, 0.02, 0.07], color: "#facc15", side: "right", ly: 420 },
];
