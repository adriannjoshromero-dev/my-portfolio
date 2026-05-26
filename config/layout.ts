import type { ResponsiveLayouts } from "react-grid-layout";

const smLayout: ResponsiveLayouts["sm"] = [
  { i: "avatar", x: 0, y: 0, w: 2, h: 2 },
  { i: "themeSwitch", x: 0, y: 3, w: 2, h: 1 },
  { i: "miniModel", x: 1, y: 2, w: 1, h: 2 },
  { i: "cardStack", x: 0, y: 2, w: 1, h: 2 },
  { i: "mapComponent", x: 1, y: 4, w: 1, h: 2 },
  { i: "iconCloud", x: 0, y: 4, w: 1, h: 2 },
];

export const layouts: Record<string, ResponsiveLayouts> = {
  all: {
    // 3D: tiles (col,row) 2-1, 2-2, 3-1, 3-2 -> x:1,y:0,w:2,h:2. Theme: 3-3 & 3-4 -> x:2,y:2,w:1,h:2.
    lg: [
      { i: "avatar", x: 0, y: 0, w: 2, h: 2 },
      { i: "miniModel", x: 3, y: 0, w: 1, h: 2 },
      { i: "mapComponent", x: 2, y: 1, w: 1, h: 2 },
      { i: "cardStack", x: 0, y: 1, w: 2, h: 2 },
      { i: "themeSwitch", x: 2, y: 0, w: 1, h: 2 },
      { i: "iconCloud", x: 3, y: 1, w: 1, h: 2 },
    ],
    md: [
      { i: "avatar", x: 0, y: 0, w: 1, h: 2 },
      { i: "miniModel", x: 1, y: 0, w: 2, h: 2 },
      { i: "mapComponent", x: 3, y: 0, w: 1, h: 2 },
      { i: "cardStack", x: 0, y: 2, w: 2, h: 2 },
      { i: "themeSwitch", x: 2, y: 2, w: 1, h: 2 },
      { i: "iconCloud", x: 3, y: 2, w: 1, h: 2 },
    ],
    sm: smLayout,
    xs: smLayout,
    xxs: smLayout,
  },

  about: {
    lg: [
      { i: "avatar", x: 0, y: 0, w: 2, h: 2 },
      { i: "cardStack", x: 2, y: 0, w: 2, h: 4 },
      { i: "miniModel", x: 0, y: 1, w: 2, h: 2 },
      { i: "iconCloud", x: 2, y: 2, w: 1, h: 2 },
      { i: "mapComponent", x: 0, y: 2, w: 2, h: 2 },
      { i: "themeSwitch", x: 3, y: 2, w: 1, h: 2 },
    ],
    md: [
      { i: "avatar", x: 0, y: 0, w: 2, h: 2 },
      { i: "cardStack", x: 2, y: 0, w: 2, h: 2 },
      { i: "miniModel", x: 0, y: 2, w: 1, h: 2 },
      { i: "iconCloud", x: 2, y: 2, w: 1, h: 2 },
      { i: "mapComponent", x: 1, y: 2, w: 1, h: 2 },
      { i: "themeSwitch", x: 3, y: 0, w: 1, h: 2 },
    ],
    sm: smLayout,
    xs: smLayout,
    xxs: smLayout,
  },

  projects: {
    // Intro (avatar): tile row 2 col 1 -> x:0,y:1,w:1,h:1. Theme: rows 3-4 cols 1-4 -> x:0,y:2,w:4,h:2.
    lg: [
      { i: "iconCloud", x: 0, y: 0, w: 2, h: 2 },
      { i: "mapComponent", x: 2, y: 0, w: 2, h: 2 },
      { i: "avatar", x: 0, y: 1, w: 1, h: 2 },
      { i: "cardStack", x: 1, y: 1, w: 2, h: 2 },
      { i: "miniModel", x: 3, y: 1, w: 1, h: 2 },
      { i: "themeSwitch", x: 0, y: 2, w: 4, h: 1 },
    ],
    md: [
      { i: "iconCloud", x: 0, y: 0, w: 2, h: 2 },
      { i: "mapComponent", x: 2, y: 0, w: 2, h: 2 },
      { i: "avatar", x: 0, y: 2, w: 1, h: 2 },
      { i: "cardStack", x: 1, y: 1, w: 2, h: 2 },
      { i: "miniModel", x: 3, y: 1, w: 1, h: 2 },
      { i: "themeSwitch", x: 0, y: 2, w: 4, h: 1 },
    ],
    sm: smLayout,
    xs: smLayout,
    xxs: smLayout,
  },
};

export const selectedCard: Record<string, Record<string, boolean>> = {
  all: {
    avatar: true,
    themeSwitch: true,
    cardStack: true,
    mapComponent: true,
    iconCloud: true,
    miniModel: true,
  },
  about: {
    avatar: true,
    themeSwitch: false,
    cardStack: true,
    mapComponent: true,
    iconCloud: true,
    miniModel: true,
  },
  projects: {
    avatar: false,
    themeSwitch: true,
    cardStack: false,
    mapComponent: true,
    iconCloud: true,
    miniModel: false,
  },
};
