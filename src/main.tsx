import { createRoot } from "react-dom/client";
import "./index.css";

const root = createRoot(document.getElementById("root")!);

function showError(message: string) {
  root.render(
    <main role="alert" className="mx-auto max-w-lg px-6 py-16">
      <h1 className="text-2xl font-semibold">HealthAI could not start</h1>
      <p className="mt-4">{message}</p>
      <button className="mt-6 rounded-lg bg-primary px-5 py-3 text-primary-foreground"
        onClick={() => window.location.reload()}>Reload</button>
    </main>
  );
}

// The database client initializes at module load, before React can show an error.
if (!import.meta.env.VITE_SUPABASE_URL?.trim() || !import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim()) {
  showError("This build is missing its Supabase configuration. Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY before rebuilding.");
} else {
  import("./App.tsx")
    .then(({ default: App }) => root.render(<App />))
    .catch(() => showError("Check your connection and reload. If this continues, check the app configuration."));
}
