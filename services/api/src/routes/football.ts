import type { FastifyInstance } from "fastify";
import type { FootballProvider } from "../providers/types.js";

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const COMPETITIONS = new Set(["PL", "PD", "SA", "BL1", "FL1", "CL"]);

export async function registerFootballRoutes(app: FastifyInstance, provider: FootballProvider) {
  app.get<{ Querystring: { dateFrom?: string; dateTo?: string; competition?: string } }>("/api/v1/matches", async (request, reply) => {
    const { dateFrom, dateTo, competition } = request.query;
    if (competition && !COMPETITIONS.has(competition.toUpperCase())) {
      return reply.code(400).send({ error: "Unsupported competition code" });
    }
    if ((dateFrom && !DATE.test(dateFrom)) || (dateTo && !DATE.test(dateTo))) {
      return reply.code(400).send({ error: "Dates must use YYYY-MM-DD format" });
    }
    if (dateFrom && dateTo && dateFrom > dateTo) {
      return reply.code(400).send({ error: "dateFrom must be before dateTo" });
    }
    return { data: await provider.getMatches({ dateFrom, dateTo, competition }), source: "football-data.org" };
  });

  app.get<{ Params: { code: string } }>("/api/v1/competitions/:code/standings", async (request) => ({
    data: await provider.getStandings(request.params.code), source: "football-data.org"
  }));

  app.get("/api/v1/competitions", async () => ({
    data: await provider.getCompetitions(), source: "football-data.org"
  }));
}
