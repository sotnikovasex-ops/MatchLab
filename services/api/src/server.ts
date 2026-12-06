import "dotenv/config";
import Fastify from "fastify";
import { FootballDataProvider } from "./providers/football-data.js";
import { registerFootballRoutes } from "./routes/football.js";

const app = Fastify({ logger: true });
const token = process.env.FOOTBALL_DATA_TOKEN;

app.get("/health", async () => ({
  status: "ok",
  service: "matchlab-api",
  timestamp: new Date().toISOString(),
  footballProviderConfigured: Boolean(token)
}));

app.get("/api/v1", async () => ({
  name: "MatchLab API",
  version: "0.2.0",
  provider: token ? "football-data.org" : null,
  providerConfigured: Boolean(token),
  endpoints: ["/api/v1/matches", "/api/v1/competitions", "/api/v1/competitions/:code/standings"]
}));

if (token) {
  await registerFootballRoutes(app, new FootballDataProvider(token));
} else {
  app.log.warn("FOOTBALL_DATA_TOKEN is missing; football data routes are disabled");
}

app.setErrorHandler((error, _request, reply) => {
  app.log.error(error);
  const status = (error as Error & { statusCode?: number }).statusCode ?? 500;
  reply.code(status).send({ error: status >= 500 ? "Football data service unavailable" : error.message });
});

const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? "0.0.0.0";

try {
  await app.listen({ port, host });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
