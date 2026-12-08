import { API_ENDPOINTS, apiIndex, type ApiName } from "@/lib/api";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return ["index", ...Object.keys(API_ENDPOINTS)].map((n) => ({ name: `${n}.json` }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const key = name.replace(/\.json$/, "");
  if (key === "index") return Response.json(apiIndex());
  if (!(key in API_ENDPOINTS)) return new Response("Not found", { status: 404 });
  return Response.json(API_ENDPOINTS[key as ApiName](), { headers: { "Access-Control-Allow-Origin": "*" } });
}
