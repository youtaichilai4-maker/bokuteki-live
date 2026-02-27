import {
  UnifrakturMaguntia,
  Playfair_Display,
  Old_Standard_TT,
  Noto_Serif_JP,
  Newsreader,
} from "next/font/google";

export const masthead = UnifrakturMaguntia({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-masthead",
  display: "swap",
});

export const headline = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-headline",
  display: "swap",
});

export const body = Old_Standard_TT({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const japanese = Noto_Serif_JP({
  weight: ["400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-japanese",
  display: "swap",
});

export const filler = Newsreader({
  subsets: ["latin"],
  weight: ["200", "300", "400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-filler",
  display: "swap",
});
