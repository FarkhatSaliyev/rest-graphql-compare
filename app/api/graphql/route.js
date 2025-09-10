import { createYoga } from "graphql-yoga";
import { schema } from "@/app/lib/gqlSchema";

const yoga = createYoga({
  schema,
  graphqlEndpoint: "/api/graphql",
});

export { yoga as GET, yoga as POST };
