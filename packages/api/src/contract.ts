import { oc } from "@orpc/contract";
import z from "zod";

export const todoSchema = z.object({
  id: z.string(),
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
  .output(z.array(todoSchema));

export const findTodoContract = oc
  .route({ method: "GET", path: "/todos/{id}" })
  .input(z.object({ id: z.string() }))
  .errors({
    NOT_FOUND: {
      data: z.object({
        foo: z.string(),
      }),
    },
  })
  .output(todoSchema);

export const todosContract = {
  todosList: todosListContract,
  findTodo: findTodoContract,
};
