// Конфигурация Jest для модульного и интеграционного тестирования
/** @type {import('jest').Config} */
module.exports = {
	testEnvironment: "jsdom",
	setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
	// Алиас "@/..." из tsconfig и заглушки для стилей
	moduleNameMapper: {
		// Заглушка стилей должна идти ПЕРЕД алиасом "@/", иначе .scss-файл
		// будет разрешён как настоящий путь и Jest попытается его распарсить.
		"\\.(scss|sass|css)$": "<rootDir>/test/styleMock.ts",
		"^@/(.*)$": "<rootDir>/src/$1"
	},
	// Трансформируем TS/JS/MJS через SWC (быстро, без отдельного babel).
	// Автоматический JSX-runtime — как в Next.js (React можно не импортировать).
	transform: {
		"^.+\\.(m?[tj]sx?)$": [
			"@swc/jest",
			{
				jsc: {
					parser: { syntax: "typescript", tsx: true },
					transform: { react: { runtime: "automatic" } }
				}
			}
		]
	},
	// MSW и его зависимости поставляются как ESM — их нужно трансформировать
	transformIgnorePatterns: [
		"/node_modules/(?!(msw|@mswjs|@open-draft|until-async|rettime|@bundled-es-modules|strict-event-emitter|headers-polyfill|outvariant|is-node-process|graphql)/)"
	],
	// Считаем покрытие только по исходному коду приложения
	collectCoverageFrom: [
		"src/**/*.{ts,tsx}",
		"!src/**/*.d.ts",
		"!src/pages/_app.tsx",
		"!src/pages/_document.tsx"
	],
	// e2e-тесты Playwright лежат отдельно и запускаются своим раннером
	testPathIgnorePatterns: ["/node_modules/", "/e2e/"]
};
