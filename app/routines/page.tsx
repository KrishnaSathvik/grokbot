import type { Metadata } from "next";
import { RecipePage } from "@/components/recipes/RecipePage";
import { pageMetadata } from "@/lib/site";

const HREF = "/routines";
export const metadata: Metadata = pageMetadata(HREF);

export default function Page() {
  return <RecipePage kind="routine" href={HREF} />;
}
