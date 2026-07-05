export type FloorNumber = 1 | 2 | 3 | 4 | 5;

export type FloorMap = {
  floor: FloorNumber;
  label: string;
  src: string;
};

export type FloorOverlay = {
  id: string;
  floor: FloorNumber;
  name: string;
  queue: number;
  estimatedTime: string;
  x: string;
  y: string;
  width: string;
  height: string;
};

export const floorMapAspectRatio = "4 / 5";

export const srisavarindhiraFloors: FloorMap[] = [
  { floor: 1, label: "Floor 1", src: "/map.jpg" },
  { floor: 2, label: "Floor 2", src: "/map.jpg" },
  { floor: 3, label: "Floor 3", src: "/map.jpg" },
  { floor: 4, label: "Floor 4", src: "/map.jpg" },
  { floor: 5, label: "Floor 5", src: "/map.jpg" }
];

export const srisavarindhiraFloorOverlays: Record<FloorNumber, FloorOverlay[]> = {
  1: [
    {
      id: "floor-1-sample",
      floor: 1,
      name: "Floor 1 Sample",
      queue: 4,
      estimatedTime: "5 min",
      x: "38%",
      y: "45%",
      width: "20%",
      height: "10%"
    }
  ],
  2: [
    {
      id: "floor-2-sample",
      floor: 2,
      name: "Floor 2 Sample",
      queue: 7,
      estimatedTime: "10 min",
      x: "42%",
      y: "37%",
      width: "18%",
      height: "11%"
    }
  ],
  3: [
    {
      id: "floor-3-sample",
      floor: 3,
      name: "Floor 3 Sample",
      queue: 2,
      estimatedTime: "3 min",
      x: "31%",
      y: "53%",
      width: "22%",
      height: "9%"
    }
  ],
  4: [
    {
      id: "floor-4-sample",
      floor: 4,
      name: "Floor 4 Sample",
      queue: 9,
      estimatedTime: "12 min",
      x: "54%",
      y: "42%",
      width: "17%",
      height: "12%"
    }
  ],
  5: [
    {
      id: "floor-5-sample",
      floor: 5,
      name: "Floor 5 Sample",
      queue: 5,
      estimatedTime: "8 min",
      x: "45%",
      y: "48%",
      width: "19%",
      height: "10%"
    }
  ]
};
