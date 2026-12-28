import { servicesText } from "@/lib/content/machine-text";

export const dynamic = "force-static";

export function GET() {
  return new Response(servicesText(), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
