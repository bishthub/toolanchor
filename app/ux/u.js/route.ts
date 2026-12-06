import { statsScript } from "@/lib/stats";

// The Umami tracker from this domain (lib/stats.ts). Rendered on request: a build-time copy would bake in
// whatever the build machine could fetch (an empty script when it cannot reach stats.oneobit.com).
export const dynamic = "force-dynamic";

export function GET(): Promise<Response> {
  return statsScript();
}
