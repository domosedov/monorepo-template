import { createORPCClient, createSafeClient, onError } from "@orpc/client";
import type { ContractRouterClient } from "@orpc/contract";
import type { JsonifiedClient } from "@orpc/openapi-client";
import { OpenAPILink } from "@orpc/openapi-client/fetch";
import { todosContract } from "@repo/api/contract";

const link = new OpenAPILink(todosContract, {
  url: "http://localhost:8080/rpc",
  headers: () => ({
    "x-api-key": "my-api-key",
  }),
  fetch: (request, init) => {
    return globalThis.fetch(request, {
      ...init,
      credentials: "include", // Include cookies for cross-origin requests
    });
  },
  interceptors: [
    onError((error) => {
      console.error(error);
    }),
  ],
});

export const orpcClient: JsonifiedClient<
  ContractRouterClient<typeof todosContract>
> = createORPCClient(link);

export const orpcSafeClient = createSafeClient(orpcClient);
