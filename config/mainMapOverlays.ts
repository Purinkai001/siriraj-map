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
    name: "Srisavarindhira",
    href: "/Srisavarindhira",
    x: "61%",
    y: "38%",
    width: "19%",
    height: "9%"
  },
  {
    id: "area-2",
    name: "Area 2",
    x: "15%",
    y: "33%",
    width: "14%",
    height: "10%"
  },
  {
    id: "area-3",
    name: "Area 3",
    x: "34%",
    y: "28%",
    width: "15%",
    height: "10%"
  },
  {
    id: "area-4",
    name: "Area 4",
    x: "42%",
    y: "54%",
    width: "18%",
    height: "9%"
  },
  {
    id: "area-5",
    name: "Area 5",
    x: "64%",
    y: "56%",
    width: "13%",
    height: "14%"
  }
];
