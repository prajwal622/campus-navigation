// src/services/routing/routing.ts: pluggable, UI-independent routing module.
export interface GraphEdge { source: string; destination: string; distanceM: number; accessible: boolean }
export interface RouteResult { path: string[]; distanceM: number; minutes: number }
export interface RoutingStrategy {
  findRoute(edges: GraphEdge[], from: string, to: string, opts?: { accessibleOnly?: boolean }): RouteResult | null;
}

const WALK_SPEED_MPS = 1.3;

export const dijkstraStrategy: RoutingStrategy = {
  findRoute(edges, from, to, opts = {}) {
    // Build an undirected adjacency list, skipping inaccessible edges if requested.
    const adj = new Map<string, { to: string; w: number }[]>();
    const link = (a: string, b: string, w: number) => (adj.get(a) ?? adj.set(a, []).get(a)!).push({ to: b, w });
    for (const e of edges) {
      if (opts.accessibleOnly && !e.accessible) continue;
      link(e.source, e.destination, e.distanceM);
      link(e.destination, e.source, e.distanceM);
    }
    if (!adj.has(from) || !adj.has(to)) return null;

    const dist = new Map<string, number>([[from, 0]]);
    const prev = new Map<string, string>();
    const queue = new Set<string>([from]);
    while (queue.size) {
      let u = [...queue].reduce((a, b) => (dist.get(a)! <= dist.get(b)! ? a : b));
      queue.delete(u);
      if (u === to) break;
      for (const { to: v, w } of adj.get(u) ?? []) {
        const alt = dist.get(u)! + w;
        if (alt < (dist.get(v) ?? Infinity)) { dist.set(v, alt); prev.set(v, u); queue.add(v); }
      }
    }
    if (!dist.has(to)) return null;
    const path = [to];
    while (path[0] !== from) path.unshift(prev.get(path[0])!);
    const distanceM = dist.get(to)!;
    return { path, distanceM, minutes: Math.max(1, Math.round(distanceM / WALK_SPEED_MPS / 60)) };
  },
};

// Swap this one line to change algorithms later (A*, accessibility-weighted, crowd-aware...).
export const router: RoutingStrategy = dijkstraStrategy;

// Example data loader (src/services/routing/loadGraph.ts):
//   const { data } = await supabase.from('graph_edges')
//     .select('source_location_id, destination_location_id, distance_m, accessible');
//   const edges = data!.map(r => ({ source: r.source_location_id, destination: r.destination_location_id,
//                                   distanceM: Number(r.distance_m), accessible: r.accessible }));
