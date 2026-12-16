# Transit Quizzes

Learn a city's rail system by riding it: each question puts you somewhere real and asks you to get somewhere worth going, by clicking your start station, each transfer, and your last stop on a themed, animated map.

Cities, each in its own feature folder under `src/features/`:

| City | System | Folder |
| --- | --- | --- |
| Washington, D.C. | Metro | `dc-metro` |
| New York City | subway | `nyc-subway` |
| London | the Tube | `london-tube` |

Shared code lives in `src/core/`: the network model, route checking (`route.ts`), questions and difficulty (`quiz.ts`), and the map (`map/CityMap.tsx`).

## Difficulty

- **Easy:** concrete start, concrete end ("14th St & U St NW" to "Eastern Market").
- **Medium:** concrete start, abstract end ("... to a big outdoor market").
- **Hard:** both abstract.

Any valid route counts. The quiz can also show the route with the fewest transfers.

## Develop

```powershell
npm ci
npm run dev
npm test
npm run build
```

## Data and links

Map tiles: [OpenFreeMap](https://openfreemap.org), data © OpenStreetMap contributors. Events are links only; nothing is stored.

## Deploy

Static build served by unprivileged nginx (`Dockerfile`, `compose.yaml`), bound to loopback for the homelab edge proxy, following the same pattern as media-collections.
