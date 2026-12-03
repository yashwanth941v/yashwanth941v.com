import type { ImageMetadata } from "astro";

import p4kAa from "../assets/raw/p4kAaBAtW01geYfC6VolXNPc.png";
import d6TiTo from "../assets/raw/d6TiToFRoLSJYavulAXUcJyKp9w.png";
import CaYpln from "../assets/raw/CaYpln8cJFMa3Rx5Xe8R09d25Q.png";
import EOg2dB from "../assets/raw/EOg2dBHUzzVpdctcTyTF1kScGI4.jpg";
import EAEk1c from "../assets/raw/EAEk1cD9qMzRmMp26HCXruIdn4A.png";
import NBIyyG from "../assets/raw/NBIyyGlswhhHlF7S99c1ScBvOg.png";
import O7jILX from "../assets/raw/O7jILXlVd4Isn6P4Jyoz8tus40.png";
import qJlyAB from "../assets/raw/qJlyABtprKdg5KDPsVJxNlgnYNE.png";
import Aqr8qK from "../assets/raw/0Aqr8qKZCLcIJTzOi4sqtEyFjR4.png";
import SBUw6M from "../assets/raw/SBUw6MiVtu8XLWKorpvHHCKGG4.png";
import unGSXp from "../assets/raw/unGSXplw7pAW62ShWtKOAIl0SQ.png";
import iwEGVb from "../assets/raw/iwEGVbYZKgLK399Fix7v6hYyCw.png";
import G2XeHt from "../assets/raw/G2XeHt2akTN2bKlsuvtyllooJw.png";
import hotyhns from "../assets/raw/8hotyhns6rue4tXbuQ7qP4UBG4.png";
import dHBrTh from "../assets/raw/dHBrThEfZSpBXSUob95uAXPC5c.png";
import nyQVJV from "../assets/raw/nyQVJVu6erMXO40PW4ILpjoXvQ.png";
import FWJ25d from "../assets/raw/6xFWJ25dwRt6BkfVxjLJEPg6GM0.png";

export interface Experiment {
  src: ImageMetadata;
  ratio: string;
}

/**
 * Row-major order from the live site. Desktop renders three explicit columns
 * (index % 3) to preserve the original masonry arrangement; mobile renders
 * this order directly.
 */
export const experiments: Experiment[] = [
  { src: p4kAa, ratio: "427 / 295" },
  { src: d6TiTo, ratio: "427 / 428" },
  { src: CaYpln, ratio: "427 / 429" },
  { src: EOg2dB, ratio: "427 / 306" },
  { src: EAEk1c, ratio: "427 / 428" },
  { src: NBIyyG, ratio: "427 / 428" },
  { src: O7jILX, ratio: "427 / 259" },
  { src: qJlyAB, ratio: "427 / 280" },
  { src: Aqr8qK, ratio: "427 / 266" },
  { src: SBUw6M, ratio: "427 / 288" },
  { src: unGSXp, ratio: "427 / 287" },
  { src: iwEGVb, ratio: "427 / 427" },
  { src: G2XeHt, ratio: "427 / 428" },
  { src: hotyhns, ratio: "427 / 419" },
  { src: dHBrTh, ratio: "427 / 261" },
  { src: nyQVJV, ratio: "427 / 301" },
  { src: FWJ25d, ratio: "427 / 288" },
];
