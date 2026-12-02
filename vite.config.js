
import { fileURLToPath, URL } from "node:url";
import * as dotenv from "dotenv";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

dotenv.config();

export default defineConfig({
    base: "/pokedle/",

    define: {
        BUILD_API_URL: JSON.stringify(process.env.SERVER_API_URL),
        ENVIRONMENT: JSON.stringify(process.env.ENVIRONMENT)
    },

    plugins: [
        vue()
    ],

    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./client", import.meta.url)),
        },
    },

    server: {
        port: Number(process.env.CLIENT_PORT) || 5173,
    }
});
