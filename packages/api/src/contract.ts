import { oc } from "@orpc/contract";
import { TodoSchema } from "@repo/db/zod";
import z from "zod";

export const todoSchema = z.object({
  id: z.number(),
  title: z.string(),
  completed: z.boolean(),
});

export const todosListContract = oc
  .route({ method: "GET", path: "/todos" })
  .input(
    z.object({
      query: z
        .object({
          q: z.string().optional(),
        })
        .optional(),
    })
  )
  .output(z.array(TodoSchema));

export const findTodoContract = oc
  .route({ method: "GET", path: "/todos/{id}", inputStructure: "detailed" })
  .input(
    z.object({
      params: z.object({
        id: z.coerce.number(),
      }),
    })
  )
  .errors({
    NOT_FOUND: {
      data: z.object({
        foo: z.string(),
      }),
    },
  })
  .output(TodoSchema);

export const todosContract = {
  todosList: todosListContract,
  findTodo: findTodoContract,
};
