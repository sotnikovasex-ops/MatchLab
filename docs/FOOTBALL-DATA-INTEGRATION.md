# Football data integration

MatchLab uses the football-data.org v4 API through a server-side provider adapter.

## Setup
1. Register for an API token at https://www.football-data.org/client/register.
2. Copy `services/api/.env.example` to `services/api/.env`.
3. Set `FOOTBALL_DATA_TOKEN` in the local environment.
4. Start the API service.

The token must never be added to the mobile app or committed to Git.

## Endpoints
- `GET /api/v1/matches?dateFrom=YYYY-MM-DD&dateTo=YYYY-MM-DD`
- `GET /api/v1/matches?competition=PL`
- `GET /api/v1/competitions`
- `GET /api/v1/competitions/PL/standings`

Supported competition codes: PL, PD, SA, BL1, FL1, CL.

## Limits and coverage
The provider's free tier currently documents 10 authenticated requests per minute. MatchLab caches successful provider responses briefly (30 seconds) to avoid unnecessary requests. Coverage and available fields depend on the provider plan; a valid API token is required for match and standings endpoints.

The mobile UI still has a local demo fallback. Live provider data is not displayed until an API token is configured and the app is pointed at the API server.
