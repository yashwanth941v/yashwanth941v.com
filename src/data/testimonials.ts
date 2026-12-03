import type { ImageMetadata } from "astro";

import framerUniversity from "../assets/raw/slsw1dn6Ta5mCnmH82XuEVzXjc.jpg";
import barryGrant from "../assets/raw/PtmjiImqxHyICi61uEJFOv7yk0U.png";
import nicholasHibbler from "../assets/raw/P0CSQi0AlYaXdaJMcQgyQ2zAj0.jpg";
import guillermoRauch from "../assets/raw/hJaLAf0vhbwVc761hBtjjB2Fs98.jpg";
import joel from "../assets/raw/yIoDaHe3eHPlr7QiTDx4iUinLs.png";
import usmanRajab from "../assets/raw/xScmy4bjFpTau6ecCUibd3GYfc.jpg";

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatar: ImageMetadata;
  href?: string;
}

/** Column-major order matching the desktop two-column masonry. */
export const testimonials: Testimonial[] = [
  {
    quote:
      "if you keep going i'm sure you'll achieve great things too, as you're greatly talented :)",
    name: "Framer University",
    role: "75k+ on YouTube",
    avatar: framerUniversity,
  },
  {
    quote:
      "I know I keep saying this, but for your age, your eye for design and aesthetics is outrageously good.",
    name: "Barry Grant",
    role: "Client Work",
    avatar: barryGrant,
  },
  {
    quote:
      "It was a pleasure working with Yashwanth. He is intuitive, sharp and his eye for minimalist design is what drew me to hire him for my project.",
    name: "Joel",
    role: "Client Work",
    avatar: joel,
    href: "https://contra.com/yashwanth_v_2uzooquu/reviews?r=yashwanth_v_2uzooquu",
  },
  {
    quote: "You got some killer designs brother, love to see it",
    name: "Nicholas Hibbler",
    role: "Head of Agencies @WhopIO",
    avatar: nicholasHibbler,
  },
  {
    quote: "Clean",
    name: "Guillermo Rauch",
    role: "CEO Vercel",
    avatar: guillermoRauch,
    href: "https://x.com/rauchg/status/1961852952286834932",
  },
  {
    quote:
      "Yashwanth was great to work with - quick to understand what was needed and delivered high quality designs fast. Super reliable and talented.",
    name: "Usman Rajab",
    role: "Client Work",
    avatar: usmanRajab,
    href: "https://contra.com/yashwanth_v_2uzooquu/reviews?r=yashwanth_v_2uzooquu",
  },
];
