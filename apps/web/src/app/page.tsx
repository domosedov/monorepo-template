import { Button } from "@repo/ui/button";
import { orpcSafeClient } from "../orpc-client";
import { SignIn } from "./signin";
import { SignUp } from "./signup";

export default async function Home() {
  const { data: todos } = await orpcSafeClient.todosList({});

  return (
    <div>
      <main>
        <ul>
          {todos?.map((todo) => (
            <li key={todo.id}>{todo.title}</li>
          ))}
        </ul>
        <Button appName="web">Open alert</Button>
        <SignUp />
        <SignIn />
      </main>
    </div>
  );
}
