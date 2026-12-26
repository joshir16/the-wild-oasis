import { useState, type SubmitEvent } from "react";
import { useLogin } from "./useLogin";

import { Button, Input, Label, Spinner } from "@cassini-ui/react";

function LoginForm() {
  const [email, setEmail] = useState("rishabh@example.com");
  const [password, setPassword] = useState("12345678");
  const { login, isPending } = useLogin();

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email || !password) return;

    // login({ email, password });
    login(
      { email, password },
      {
        onSettled: () => {
          setEmail("");
          setPassword("");
        },
      },
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-6 rounded-(--border-radius-md) border border-(--color-grey-100) bg-(--color-grey-0) px-10 py-6 text-sm"
    >
      <div className="flex flex-col gap-2 py-2">
        <Label htmlFor="email">Email address</Label>
        <Input
          type="email"
          id="email"
          // Helps password managers recognize the login field
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isPending}
          required
        />
      </div>

      <div className="flex flex-col gap-2 py-2">
        <Label htmlFor="password">Password</Label>
        <Input
          type="password"
          id="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isPending}
          required
        />
      </div>

      <div className="flex flex-col gap-2 py-2">
        <Button type="submit" size="lg" className="w-full" disabled={isPending}>
          {!isPending ? "Log in" : <Spinner variant={"muted"} size={"sm"} />}
        </Button>
      </div>
    </form>
  );
}

export default LoginForm;
