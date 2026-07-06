export type MainMapOverlay = {
  id: string;
  name: string;
  x: string;
  y: string;
  width: string;
  height: string;
  href?: string;
};

export const mainMapImage = {
  src: "/map.jpg",
  aspectRatio: "4 / 5"
};

export const mainMapOverlays: MainMapOverlay[] = [
  {
    id: "srisavarindhira",
    name: "อาคารศรีสวรินทิรา (Srisavarindhira)",
    href: "/Srisavarindhira",
    x: "59%",
    y: "39%",
    width: "15%",
    height: "12%"
  },
  {
    id: "inter-pi-shaped",
    name: "ตึก ๑๐๐ ปี สมเด็จพระศรีนครินทร์ (INTER PI-SHAPED)",
    x: "15%",
    y: "31%",
    width: "10%",
    height: "21%"
  },
  {
    id: "simd-clinic",
    name: "ศาลาศิริราช 100 ปี (SIMD Clinic)",
    x: "26%",
    y: "30%",
    width: "12%",
    height: "16%"
  },
  {
    id: "sitt-building",
    name: "อาคารเฉลิมพระเกียรติ (SITT)",
    x: "39%",
    y: "41%",
    width: "13%",
    height: "8%"
  },
  {
    id: "ratchaphaethayalai-hall",
    name: "หอประชุมราชแพทยาลัย (SIPO / SIET)",
    x: "45%",
    y: "56%",
    width: "9%",
    height: "7%"
  }
];
