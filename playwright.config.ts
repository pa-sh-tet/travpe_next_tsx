import { defineConfig, devices } from "@playwright/test";

// Конфигурация end-to-end тестов.
// Перед прогоном автоматически поднимается dev-сервер Next.js на порту 3000.
export default defineConfig({
	testDir: "./e2e",
	timeout: 60_000,
	fullyParallel: false,
	reporter: [["list"]],
	use: {
		baseURL: "http://localhost:3000",
		trace: "on-first-retry"
	},
	projects: [
		{ name: "chromium", use: { ...devices["Desktop Chrome"] } }
	],
	webServer: {
		command: "npm run dev",
		url: "http://localhost:3000/login",
		reuseExistingServer: !process.env.CI,
		timeout: 180_000
	}
});
