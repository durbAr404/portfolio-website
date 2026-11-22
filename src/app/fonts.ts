import { Archivo, JetBrains_Mono } from "next/font/google";

/*
 * Self-hosted at build time by next/font.
 *  - Archivo (variable weight + width): expanded cuts for display, normal width for body text
 *  - JetBrains Mono: labels, numbers, the terminal
 */
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const fontVariables = [archivo.variable, jetbrains.variable].join(" ");
