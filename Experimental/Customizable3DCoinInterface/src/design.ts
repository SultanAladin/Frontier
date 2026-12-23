export const marks: Record<string, string> = {
  "Pixel Fold":
    "M6 33 29 9H72C102 9 104 45 79 61Q70 67 56 67H44L60 47H66C76 47 82 30 70 30H9Z M26 38H57L18 92H1L17 67H4Z",
  "Pixel Flux":
    "M6 29 22 8H68C106 8 101 64 61 64H45L60 44H67C77 44 78 29 69 29Z M28 36H57L18 91H1Z M45 71H72L53 91H30Z",
  "Pixel Orbit":
    "M15 93V43A38 38 0 1 1 53 81H44V61H53A18 18 0 1 0 35 43V78Z M44 53V43A9 9 0 1 1 53 53Z",
  "Pixel Apex":
    "M2 51 50 3 94 47 59 82 37 60 51 46 59 54 66 47 50 31 16 65Z M23 72 37 58 60 81 46 95Z",
  "Pixel Link":
    "M3 53 44 12Q65 -6 85 14T84 55L65 74 51 60 70 41Q79 32 71 25T55 28L17 67Z M21 74 60 35 73 48 34 87Z M44 87 56 75 67 86 55 98Z",
  "PX Monogram":
    "M3 88 19 34H36L20 88Z M10 26 16 10H51Q76 10 66 36L56 46 44 34Q54 26 43 26Z M29 88 53 59 38 40H56L63 48 80 26H99L73 60 95 88H74L62 72 49 88Z",
  "Pixel Ribbon":
    "M18 8H60C105 8 105 72 60 72H49V51H61C77 51 77 29 61 29H39Z M18 18 40 40V76L18 96Z",
  "Pixel Wave":
    "M1 48C19 1 83 -11 96 28 107 62 53 83 37 57 75 61 89 25 60 25 37 25 24 52 1 48Z M10 93C18 59 40 33 63 33 40 46 37 91 10 93Z",
  None: "",
};
export const metals = [
  {
    name: "Gold",
    colors: [
      "210c03",
      "633109",
      "aa671c",
      "dea041",
      "f6ca70",
      "ffe69b",
      "fff6c9",
      "ffffff",
    ],
    text: "1 OZ • 999.9 FINE GOLD",
  },
  {
    name: "Silver",
    colors: [
      "0c0d10",
      "38393c",
      "77797d",
      "a4a7ad",
      "c4c8cd",
      "e8ebee",
      "fafafa",
      "ffffff",
    ],
    text: "1 OZ • 999 FINE SILVER",
  },
  {
    name: "Rose",
    colors: [
      "280e09",
      "6e3528",
      "b46b58",
      "dc9b85",
      "fac6b0",
      "ffe0cd",
      "fff4ea",
      "ffffff",
    ],
    text: "1 OZ • ROSE GOLD",
  },
  {
    name: "Copper",
    colors: [
      "240c04",
      "60260d",
      "9a4622",
      "c37347",
      "eb9f71",
      "ffcc9f",
      "ffe5bd",
      "ffffff",
    ],
    text: "1 OZ • PURE COPPER",
  },
  {
    name: "Onyx",
    colors: [
      "000000",
      "08080a",
      "18181c",
      "303136",
      "525458",
      "737579",
      "a7a7aa",
      "f6f6fa",
    ],
    text: "1 OZ • BLACK ONYX",
  },
];
export const initial = {
  name: "Pixel Coin",
  metal: 0,
  mark: "Pixel Fold",
  size: 100,
  top: "PIXEL COIN",
  bottom: metals[0].text,
  center: "PIXEL",
  year: "2026",
  border: "Double ring",
  accent: "Star",
  edge: "Reeded",
  finish: "Brushed",
  style: "Raised",
  font: "Modern",
  lines: true,
};
export type Design = typeof initial;
export const fields = {
  top: "Upper arc",
  bottom: "Lower arc",
  center: "Wordmark",
  year: "Year",
};
export const presets = {
  top: [
    "PIXEL COIN",
    "PIXEL RESERVE",
    "PIXEL MINT",
    "PIXEL • GENESIS",
    "UNITED BY DESIGN",
  ],
  bottom: [
    ...metals.map((m) => m.text),
    "20 G • 999.9 FINE GOLD",
    "LIMITED EDITION",
    "DIGITAL CURRENCY",
    "GENESIS SERIES",
  ],
  center: ["PIXEL", "Pixel", "PIXEL COIN", "PXL", "ONE PIXEL", "№ PX0001"],
  year: ["2026", "2025", "2024", "2023", "MMXXVI", "20g", "1 OZ", "№ 0001"],
};
