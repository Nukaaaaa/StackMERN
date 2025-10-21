import { gql } from 'graphql-tag'; // optional helper, but we can inline SDL as string
export const typeDefs = /* GraphQL */ `
  scalar DateTime

  type Todo {
    id: ID!
    title: String!
    completed: Boolean!
    createdAt: DateTime!
    updatedAt: DateTime!
  }

  type Stats {
    total: Int!
    completed: Int!
    active: Int!
  }

  input UpdateTodoInput {
    title: String
    completed: Boolean
  }

  type Query {
    todos: [Todo!]!
    todo(id: ID!): Todo
    stats: Stats!
  }

  type Mutation {
    addTodo(title: String!): Todo!
    updateTodo(id: ID!, input: UpdateTodoInput!): Todo
    toggleTodo(id: ID!): Todo
    removeTodo(id: ID!): Boolean!
    clearCompleted: Int! # returns number removed
  }
`;
