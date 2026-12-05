import { profile } from "@/content/profile";
import { Button } from "@/ui/primitives/button";

// placeholder until the chat (step 5)
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-chat flex-col gap-4 px-4 py-8 sm:px-6">
      <h1 className="text-display font-bold">{profile.name}</h1>
      <p className="text-foreground-secondary">{profile.summary}</p>
      <div>
        <Button variant="brand">Ask me</Button>
      </div>
    </main>
  );
}
