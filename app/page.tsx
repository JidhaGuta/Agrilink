import { redirect } from "next/navigation";

export default function Home() {
  // Automatically redirect to /login
  redirect("/login");

  // Optional fallback UI (not really visible because of redirect)
  return null;
}
