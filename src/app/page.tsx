"use client";
import { usePrivy } from "@privy-io/react-auth";

export default function Home() {
  const { ready, authenticated, user, logout, login } = usePrivy();
  if (!ready) return <div>Loading...</div>;

  return (
    <div>
      <h1>Hello World</h1>
      {(authenticated && <button onClick={logout}>Logout</button>) || (
        <button onClick={login}>Login</button>
      )}
    </div>
  );
}
