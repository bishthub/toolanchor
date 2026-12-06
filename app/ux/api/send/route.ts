import { statsSend } from "@/lib/stats";

// Forwards tracker events to Umami with the visitor's own address (lib/stats.ts).
export const dynamic = "force-dynamic";

export function POST(req: Request): Promise<Response> {
  return statsSend(req);
}
