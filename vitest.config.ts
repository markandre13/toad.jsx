import { defineConfig } from "vitest/config"
import { playwright } from "@vitest/browser-playwright"

export default defineConfig({
    oxc: {
        jsx: {
            runtime: "automatic",
            importSource: "toad.jsx"
        }
    },
    test: {
        browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: "chromium" }]
        },
        reporters: [
            ['tree', { summary: false }]
        ]
    }
})
