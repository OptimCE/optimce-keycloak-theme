import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { keycloakify } from "keycloakify/vite-plugin";

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        keycloakify({
            // The theme's real name. Without it Keycloakify 11 falls back to
            // package.json's name ("keycloakify-starter"): the jar then held
            // theme/keycloakify-starter/ and the FTL told the page so, while the
            // realm asks for loginTheme "optimce".
            themeName: "optimce",
            accountThemeImplementation: "none"
        })
    ]
});
