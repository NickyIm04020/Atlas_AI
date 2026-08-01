# Future Integrations

None of these are wired up yet. Each will be implemented as a `src/services`
module behind a typed interface, so mocked and live implementations are
interchangeable.

| Concern            | Candidate provider(s) | Needs                            |
| ------------------ | --------------------- | -------------------------------- |
| AI / chat          | Anthropic (Claude)    | `ANTHROPIC_API_KEY`              |
| Database           | Supabase / PostgreSQL | Supabase project URL + keys      |
| Flights            | Amadeus, Skyscanner   | API credentials                  |
| Hotels             | Booking.com, Agoda    | API credentials / partner access |
| Maps               | Mapbox or Google Maps | Public token / API key           |
| Weather            | OpenWeather           | API key                          |
| Places             | Google Places         | API key                          |
| Events             | Eventbrite            | API key                          |
| Community insights | Reddit API / search   | API credentials                  |
| Social signals     | X (Twitter) API       | API credentials (if available)   |

See `.env.local.example` at the project root for the documented env var
contract. When enabling an integration, implement it as a service that
satisfies the same interface the mock currently exposes — UI and agent code
should not need to change.
