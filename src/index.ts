import express from "express";
import cors from "cors";
import { json } from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import { typeDefs } from "./schema.js";
import { resolvers } from "./resolvers.js";

async function main() {
  const app = express();

  // Required by Apollo docs: supply your own JSON body parser & CORS.
  app.use(cors()); // configure origins in production
  app.use(json({ limit: "1mb" }));

  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start(); // start before attaching middleware

  app.use(
    "/graphql",
    expressMiddleware(server, {
      context: async () => {
        // Example: read auth header if you add it later
        const user = null;
        return { user };
      },
    })
  );

  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => {
    console.log(`GraphQL ready at http://localhost:${PORT}/graphql`);
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
