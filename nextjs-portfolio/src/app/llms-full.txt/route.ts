import { fullText } from "@/lib/content/machine-text";

export const dynamic = "force-static";

export function GET() {
  return new Response(fullText(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
