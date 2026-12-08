import type { Metadata } from "next";
import { ReferencePage } from "@/components/reference/ReferencePage";
import { referenceDoc } from "@/data/reference";
import { pageMetadata } from "@/lib/site";

const HREF = "/troubleshooting";
export const metadata: Metadata = pageMetadata(HREF);

export default function Page() {
  return <ReferencePage doc={referenceDoc(HREF)} />;
}
