import { createSchema } from "graphql-yoga";
import { getUsers, getUser, getPostsByUser, getCommentsByPost } from "./dataFetchers.js";

export const schema = createSchema({
  typeDefs: /* GraphQL */ `
    type Query {
      users: [User!]!
      user(id: ID!): User
    }

    type User {
      id: ID!
      name: String!
      email: String!
      posts: [Post!]!
    }

    type Post {
      id: ID!
      title: String!
      body: String!
      comments: [Comment!]!
    }

    type Comment {
      id: ID!
      name: String!
      email: String!
      body: String!
    }
  `,
  resolvers: {
    Query: {
      users: async () => getUsers(),
      user: async (_, { id }) => getUser(id),
    },
    User: {
      posts: async (parent) => getPostsByUser(parent.id),
    },
    Post: {
      comments: async (parent) => getCommentsByPost(parent.id),
    },
  },
});
