import { linesBetween, stopsBetween, type Network } from './network'

export interface Leg {
  from: string
  to: string
  /** Lines that run directly between the two stations without a change. */
  lineIds: string[]
  stops: number
}

export type RouteCheck =
  | { ok: true; legs: Leg[]; transfers: number }
  | { ok: false; reason: string; failedLeg?: { from: string; to: string } }

/**
 * Checks a rider's clicks: start station, each transfer station, end station.
 * Every pair of consecutive clicks must be joined by a single line.
 */
export function checkRoute(network: Network, clicks: string[]): RouteCheck {
  if (clicks.length < 2) return { ok: false, reason: 'Pick a start and an end station.' }
  for (const id of clicks) {
    if (!network.stations[id]) return { ok: false, reason: `Unknown station: ${id}` }
  }
  const legs: Leg[] = []
  for (let i = 0; i < clicks.length - 1; i++) {
    const from = clicks[i]
    const to = clicks[i + 1]
    const lines = linesBetween(network, from, to)
    if (lines.length === 0) {
      return {
        ok: false,
        reason: `No single line runs from ${network.stations[from].name} to ${network.stations[to].name}.`,
        failedLeg: { from, to },
      }
    }
    legs.push({
      from,
      to,
      lineIds: lines.map((l) => l.id),
      stops: Math.min(...lines.map((l) => stopsBetween(l, from, to))),
    })
  }
  return { ok: true, legs, transfers: legs.length - 1 }
}

/**
 * The route with the fewest transfers, then the fewest stops.
 * Returned as clicks (start, transfers, end), the same shape a rider enters.
 */
export function bestRoute(network: Network, from: string, to: string): string[] | null {
  if (from === to) return [from]
  type Node = { station: string; path: string[]; transfers: number; stops: number }
  const cost = (n: Node) => n.transfers * 1000 + n.stops
  const best = new Map<string, number>([[from, 0]])
  const queue: Node[] = [{ station: from, path: [from], transfers: -1, stops: 0 }]
  while (queue.length) {
    queue.sort((a, b) => cost(a) - cost(b))
    const node = queue.shift()!
    if (node.station === to) return node.path
    for (const line of network.lines) {
      if (!line.stations.includes(node.station)) continue
      for (const next of line.stations) {
        if (next === node.station) continue
        const candidate: Node = {
          station: next,
          path: [...node.path, next],
          transfers: node.transfers + 1,
          stops: node.stops + stopsBetween(line, node.station, next),
        }
        if (cost(candidate) < (best.get(next) ?? Infinity)) {
          best.set(next, cost(candidate))
          queue.push(candidate)
        }
      }
    }
  }
  return null
}
