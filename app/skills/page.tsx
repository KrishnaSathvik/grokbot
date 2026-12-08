import type { Metadata } from "next";
import { RecipePage } from "@/components/recipes/RecipePage";
import { pageMetadata } from "@/lib/site";

const HREF = "/skills";
export const metadata: Metadata = pageMetadata(HREF);

export default function Page() {
  return <RecipePage kind="skill" href={HREF} />;
}
