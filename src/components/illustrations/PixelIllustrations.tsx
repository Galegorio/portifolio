import { PixelArt } from "./PixelArt";

const islandRows = [
  "......................s.",
  "..s..............mm.....",
  "................mmm.....",
  "......s.........mm......",
  "...........ttt..........",
  "..........ttttt.....s...",
  "..........ttttt.........",
  "...........tkt..........",
  "............k...........",
  "....gggggggggggggggg....",
  "...gggggggggggggggggg...",
  "....dddddddddddddddd....",
  ".....dddddrrddddddd.....",
  "......ddrrrrrrddd.......",
  "........rrrrrrr.........",
  "..........rrr...........",
  "...........r............",
];

const islandPalette = {
  s: "fill-foreground/60",
  m: "fill-foreground",
  t: "fill-foreground/70",
  k: "fill-foreground/40",
  g: "fill-foreground/80",
  d: "fill-foreground/35",
  r: "fill-foreground/20",
};

const catRows = [
  ".f.......f..",
  ".ff.....ff..",
  ".fffffffff..",
  ".ffefffeff..",
  ".fffffffff..",
  ".ffffnffff..",
  "..fffffff...",
  "..fffffff...",
  ".fffffffff.f",
  ".fffffffff.f",
  ".ffffffffff.",
  "..ff...ff...",
];

const catPalette = {
  f: "fill-foreground/80",
  e: "fill-background",
  n: "fill-foreground/40",
};

export function PixelIslandIllustration() {
  return <PixelArt rows={islandRows} palette={islandPalette} className="max-w-[260px]" />;
}

export function PixelCatIllustration() {
  return <PixelArt rows={catRows} palette={catPalette} className="max-w-[140px]" />;
}
