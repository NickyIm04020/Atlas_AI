# Services

Data access layer between agents/features and the outside world (flights, hotels,
maps, weather, places, events, community insights, AI providers).

Every integration is implemented as a small class or module behind a typed
interface, e.g. `FlightService`, `HotelService`, `WeatherService`. In early
phases these return realistic mocked data; swapping in a live provider (Amadeus,
Booking, OpenWeather, Google Places, Anthropic, etc.) later means implementing
the same interface — no UI or agent code should need to change.

No business logic belongs in UI components — components call features, features
call services.
