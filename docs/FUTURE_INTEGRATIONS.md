# Integrations

## Live

| Concern | Provider      | Where                                            |
| ------- | ------------- | ------------------------------------------------ |
| AI      | Google Gemini | `src/lib/gemini.ts`, `src/app/api/chat/route.ts` |
| Maps    | Mapbox        | `src/services/maps-service.ts`, dashboard map    |

## Still mocked

Each of these is a `src/services` module behind a plain async function
interface returning realistic mocked data with a simulated delay. Swapping
in a live provider means reimplementing the same function signature — no
caller changes.

| Concern                | Candidate provider(s) | Needs                            |
| ---------------------- | --------------------- | -------------------------------- |
| Database / persistence | Supabase / PostgreSQL | Supabase project URL + keys      |
| Flights                | Amadeus, Skyscanner   | API credentials                  |
| Hotels                 | Booking.com, Agoda    | API credentials / partner access |
| Weather                | OpenWeather           | API key                          |
| Places                 | Google Places         | API key                          |
| Events                 | Eventbrite            | API key                          |
| Community insights     | Reddit API / search   | API credentials                  |
| Social signals         | X (Twitter) API       | API credentials (if available)   |

See `.env.local.example` at the project root for the documented env var
contract.
