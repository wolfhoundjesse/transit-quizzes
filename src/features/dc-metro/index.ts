import type { CityFeature } from '../../core/theme'
import { network } from './network'
import { questions } from './questions'
import { theme } from './theme'

export const dcMetro: CityFeature = {
  slug: 'dc',
  city: 'Washington, D.C.',
  systemName: 'Metro',
  lineWord: 'line',
  center: [-77.02, 38.9],
  zoom: 12.5,
  theme,
  network,
  questions,
}
