import {defineConfig} from "vite";
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    server: {
        port: 5173,
        proxy: {
            "/api": {
                target: "http://localhost:8085/",
                changeOrigin: true,
            },
            "/stripe":{
                target: "http://localhost:8085/",
                changeOrigin: true,
            },
            // "/ttt": {
            //     target: "http://localhost:5174/",
            //     changeOrigin: true,
            // }
        },
    },
})