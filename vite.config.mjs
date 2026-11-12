import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
  input: {
    main: resolve(import.meta.dirname, "index.html"),
    login: resolve(import.meta.dirname, "login.html"),
    react: resolve(import.meta.dirname, "react.html"),
  },
});
