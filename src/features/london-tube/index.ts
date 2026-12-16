import type { CityFeature } from '../../core/theme'

/** Placeholder until step 4. Network and questions come from the same pipeline as D.C. */
export const londonTube: CityFeature = {
  slug: 'london',
  city: 'London',
  systemName: 'the Tube',
  lineWord: 'line',
  center: [-0.12, 51.51],
  zoom: 12.5,
  theme: {
    colors: { ground: '#F2F2F0', water: '#9CC3DA', park: '#BFD8A8', building: '#DADADA', text: '#111111', accent: '#0039A6' },
    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
  },
  network: { stations: {}, lines: [] },
  questions: [],
}
