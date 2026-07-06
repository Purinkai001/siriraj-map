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
  { floor: 1, label: "Floor 1", src: "/Srisavarindhira/floor_1.jpg" },
  { floor: 2, label: "Floor 2", src: "/Srisavarindhira/floor_2.jpg" },
  { floor: 3, label: "Floor 3", src: "/Srisavarindhira/floor_3.jpg" },
  { floor: 4, label: "Floor 3A", src: "/Srisavarindhira/floor_4.jpg" },
  { floor: 5, label: "Floor 4", src: "/Srisavarindhira/floor_5.jpg" }
];

export const srisavarindhiraFloorOverlays: Record<FloorNumber, FloorOverlay[]> = {
  1: [
    {
      id: "f1-auditorium",
      floor: 1,
      name: "Auditorium (600 seats)",
      queue: 4,
      estimatedTime: "5 min",
      x: "15%",
      y: "45%",
      width: "25%",
      height: "25%"
    },
    {
      id: "f1-cafeteria",
      floor: 1,
      name: "Cafeteria / Food Court",
      queue: 2,
      estimatedTime: "3 min",
      x: "10%",
      y: "72%",
      width: "32%",
      height: "16%"
    }
  ],
  2: [
    {
      id: "f2-auditorium",
      floor: 2,
      name: "Auditorium",
      queue: 5,
      estimatedTime: "7 min",
      x: "15%",
      y: "45%",
      width: "25%",
      height: "25%"
    },
    {
      id: "f2-cybercafe",
      floor: 2,
      name: "Cyber Cafe",
      queue: 3,
      estimatedTime: "4 min",
      x: "10%",
      y: "72%",
      width: "15%",
      height: "10%"
    },
    {
      id: "f2-conference",
      floor: 2,
      name: "Conference Rooms A-D",
      queue: 6,
      estimatedTime: "8 min",
      x: "60%",
      y: "32%",
      width: "28%",
      height: "28%"
    }
  ],
  3: [
    {
      id: "f3-auditorium-400",
      floor: 3,
      name: "Auditorium (400 seats)",
      queue: 2,
      estimatedTime: "3 min",
      x: "15%",
      y: "45%",
      width: "25%",
      height: "25%"
    },
    {
      id: "f3-auditorium-150",
      floor: 3,
      name: "Auditorium (150 seats)",
      queue: 4,
      estimatedTime: "6 min",
      x: "60%",
      y: "38%",
      width: "25%",
      height: "20%"
    }
  ],
  4: [
    {
      id: "f4-auditorium-400",
      floor: 4,
      name: "Auditorium (400 seats)",
      queue: 3,
      estimatedTime: "4 min",
      x: "15%",
      y: "45%",
      width: "25%",
      height: "25%"
    },
    {
      id: "f4-auditorium-200",
      floor: 4,
      name: "Auditorium (200 seats)",
      queue: 5,
      estimatedTime: "7 min",
      x: "60%",
      y: "32%",
      width: "25%",
      height: "20%"
    }
  ],
  5: [
    {
      id: "f5-gross-anatomy",
      floor: 5,
      name: "Gross Anatomy Lab",
      queue: 8,
      estimatedTime: "12 min",
      x: "10%",
      y: "32%",
      width: "35%",
      height: "45%"
    },
    {
      id: "f5-medical-lab",
      floor: 5,
      name: "Medical Laboratory",
      queue: 4,
      estimatedTime: "5 min",
      x: "55%",
      y: "32%",
      width: "35%",
      height: "35%"
    }
  ]
};
