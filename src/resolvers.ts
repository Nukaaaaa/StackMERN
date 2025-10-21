import type { GraphQLScalarType } from "graphql";
import { Kind } from "graphql";
import * as store from "./storage.js";

const DateTime: GraphQLScalarType = {
  name: "DateTime",
  serialize(value) {
    return value;
  },
  parseValue(value) {
    return new Date(value as string).toISOString();
  },
  parseLiteral(ast) {
    if (ast.kind === Kind.STRING) return new Date(ast.value).toISOString();
    return null;
  },
};

export const resolvers = {
  DateTime,
  Query: {
    todos: () => store.getAll(),
    todo: (_: unknown, { id }: { id: string }) => store.getById(id),
    stats: async () => {
      const all = await store.getAll();
      const completed = all.filter((t) => t.completed).length;
      return { total: all.length, completed, active: all.length - completed };
    },
  },
  Mutation: {
    addTodo: (_: unknown, { title }: { title: string }) => store.add(title),
    updateTodo: (
      _: unknown,
      { id, input }: { id: string; input: Partial<store.Todo> }
    ) => store.update(id, { title: input.title, completed: input.completed }),
    toggleTodo: async (_: unknown, { id }: { id: string }) => {
      const t = await store.getById(id);
      if (!t) return null;
      return store.update(id, { completed: !t.completed });
    },
    removeTodo: (_: unknown, { id }: { id: string }) => store.remove(id),
    clearCompleted: () => store.clearCompleted(),
  },
};
