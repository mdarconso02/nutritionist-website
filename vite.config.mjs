
import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  input: {
    main: resolve(import.meta.dirname, "index.html"),
    login: resolve(import.meta.dirname, "login.html"),
  },
});
