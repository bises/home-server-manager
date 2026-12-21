const { defineConfig } = require("vite");
const react = require("@vitejs/plugin-react");

module.exports = defineConfig({
  plugins: [react()],
  build: { outDir: "build" },
  server: { proxy: { "/api": "http://localhost:5000" } },
});