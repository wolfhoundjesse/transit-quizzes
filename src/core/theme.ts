import type { Network } from './network'
import type { Question } from './quiz'

export interface CityTheme {
  /** Colour tokens applied to the page and the map. */
  colors: { ground: string; water: string; park: string; building: string; text: string; accent: string }
  fontFamily: string
}

/** Everything a city feature folder provides to the shared core. */
export interface CityFeature {
  slug: string
  city: string
  /** The local name for the system: "Metro", "subway", "the Tube". */
  systemName: string
  /** What one line is called locally: "line" in D.C. and London, "train" in NYC. */
  lineWord: string
  center: [number, number]
  zoom: number
  theme: CityTheme
  network: Network
  questions: Question[]
}
