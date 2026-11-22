/**
 * Homepage route (/). The page itself is built in src/components/home/Home.tsx.
 */
import {
  Cta,
  Hero,
  Index,
  Journey,
  Pipeline,
  Statement,
  Work,
} from "@/components/home/Home";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Index />
      <Work />
      <Pipeline />
      <Journey />
      <Statement />
      <Cta />
    </>
  );
}
