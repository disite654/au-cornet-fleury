import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// BASE vaut "/" par défaut (domaine perso ou compte.github.io).
// Le workflow GitHub le règle sur "/nom-du-depot/" pour une adresse de projet.
export default defineConfig({
  base: process.env.BASE || "/",
  plugins: [react(), tailwindcss()],
});
