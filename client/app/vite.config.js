import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vitePluginCompression from "vite-plugin-compression";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  publicDir: process.env.NODE_ENV === "production" ? "" : "",
  base: process.env.NODE_ENV === "production" ? "" : "",

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  chainWebpack: (config) => {
    config.plugins.delete("prefetch");
  },
  pluginOptions: {
    webpackBundleAnalyzer: {
      analyzerMode: "disabled",
    },
  },
  plugins: [vue(), vitePluginCompression()],
  build: {
    minify: "terser",
    terserOptions: {
      ecma: undefined,
      warnings: false,
      parse: {},
      compress: {},
      mangle: true,
      module: false,
      output: {
        comments: false,
      },
      toplevel: false,
      nameCache: null,
      ie8: false,
      keep_classnames: undefined,
      keep_fnames: false,
      safari10: false,
    },
    sourcemap: true,
  },
  server: {
    port: 8080,
    proxy: {
      "/duOpsServices": {
        target: "http://localhost:3005",
        ws: true,
        secure: false,
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/duOpsServices/, ""),
      },
      "/ExamSeatAllocationServer": {
        target: "http://localhost:8081",
        ws: true,
        secure: false,
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/ExamSeatAllocationServer/, ""),
      },

    },
  },
});
