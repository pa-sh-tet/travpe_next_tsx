import { test, expect, Page } from "@playwright/test";

// Структурно валидный JWT с истечением далеко в будущем:
// приложение при загрузке декодирует токен (jwt-decode) и проверяет exp,
// поэтому для e2e нужен корректный по форме токен, а не произвольная строка.
const TOKEN =
	"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZXhwIjo5OTk5OTk5OTk5fQ.sig";

// Перехватывает обращения к API одним обработчиком (во избежание неоднозначности
// порядка маршрутов): ответ выбирается по адресу запроса.
async function mockBackend(page: Page) {
	// Запросы идут на другой origin (бэкенд), поэтому браузеру нужны CORS-заголовки,
	// иначе ответ перехвата будет заблокирован.
	const cors = {
		"Access-Control-Allow-Origin": "*",
		"Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
		"Access-Control-Allow-Headers": "Content-Type,Authorization"
	};

	await page.route("**/api/**", route => {
		// Предварительный запрос CORS (preflight).
		if (route.request().method() === "OPTIONS") {
			return route.fulfill({ status: 204, headers: cors });
		}
		const url = route.request().url();
		// Проверка email: считаем, что пользователь существует (available=false).
		if (url.includes("/users/check-email")) {
			return route.fulfill({ headers: cors, json: { available: false } });
		}
		// Успешный вход возвращает токен.
		if (url.includes("/auth/login")) {
			return route.fulfill({
				headers: cors,
				json: {
					id: 1,
					username: "traveler",
					email: "user@travpe.ru",
					token: TOKEN
				}
			});
		}
		// Лента и прочие запросы главной страницы — пустые ответы.
		return route.fulfill({ headers: cors, json: [] });
	});
}

// End-to-end тестирование сценария авторизации с точки зрения пользователя:
// открытие страницы, ввод данных, отправка формы и переход на главную.
test.describe("Авторизация (e2e)", () => {
	test("показывает ошибки валидации при пустой форме", async ({ page }) => {
		await mockBackend(page);
		await page.goto("/login");

		await page.getByRole("button", { name: /войти/i }).click();

		await expect(page.getByText("Укажите email")).toBeVisible();
		await expect(page.getByText("Укажите пароль")).toBeVisible();
	});

	test("успешный вход перенаправляет на главную страницу", async ({ page }) => {
		await mockBackend(page);
		await page.goto("/login");

		await page.getByLabel("Email").fill("user@travpe.ru");
		await page.getByLabel("Пароль").fill("secret");
		await page.getByRole("button", { name: /войти/i }).click();

		// После успешного входа приложение редиректит на "/".
		// Таймаут увеличен: в dev-режиме первая компиляция главной страницы занимает время.
		await expect(page).toHaveURL("http://localhost:3000/", { timeout: 30_000 });

		const token = await page.evaluate(() => localStorage.getItem("userToken"));
		expect(token).toBe(TOKEN);
	});
});
