import React from "react";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { server, API } from "../../test/server";
import { renderWithProviders } from "../../test/test-utils";
import Login from "./login";

// Мок маршрутизатора Next.js: страница входа вызывает router.push после успеха.
const pushMock = jest.fn();
jest.mock("next/navigation", () => ({
	useRouter: () => ({ push: pushMock })
}));

// Запуск и остановка MSW-сервера, имитирующего бэкенд.
beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
	server.resetHandlers();
	pushMock.mockClear();
	localStorage.clear();
});
afterAll(() => server.close());

// Интеграционное тестирование формы входа: совместная работа полей,
// клиентской валидации, Redux-состояния и асинхронных запросов к API.
describe("Форма входа (login)", () => {
	const submit = () =>
		userEvent.click(screen.getByRole("button", { name: /войти/i }));

	it("показывает ошибки при отправке пустой формы", async () => {
		renderWithProviders(<Login />);
		await submit();

		expect(await screen.findByText("Укажите email")).toBeInTheDocument();
		expect(screen.getByText("Укажите пароль")).toBeInTheDocument();
	});

	it("сообщает о некорректном формате email", async () => {
		renderWithProviders(<Login />);
		await userEvent.type(screen.getByLabelText("Email"), "не-email");
		await submit();

		expect(
			await screen.findByText("Некорректный формат email")
		).toBeInTheDocument();
	});

	it("сообщает о слишком коротком пароле", async () => {
		// Email существует (available=false) — ошибки по email нет, остаётся проверка пароля.
		server.use(
			http.post(`${API}/users/check-email`, () =>
				HttpResponse.json({ available: false })
			)
		);
		renderWithProviders(<Login />);
		await userEvent.type(screen.getByLabelText("Email"), "user@travpe.ru");
		await userEvent.type(screen.getByLabelText("Пароль"), "12");
		await submit();

		expect(
			await screen.findByText("Пароль должен быть не короче 4 символов")
		).toBeInTheDocument();
	});

	it("выполняет успешный вход и сохраняет токен в состоянии", async () => {
		server.use(
			http.post(`${API}/users/check-email`, () =>
				HttpResponse.json({ available: false })
			),
			http.post(`${API}/auth/login`, () =>
				HttpResponse.json({
					id: 1,
					username: "traveler",
					email: "user@travpe.ru",
					token: "jwt-token-123"
				})
			)
		);
		const { store } = renderWithProviders(<Login />);
		await userEvent.type(screen.getByLabelText("Email"), "user@travpe.ru");
		await userEvent.type(screen.getByLabelText("Пароль"), "secret");
		await submit();

		await waitFor(() =>
			expect(store.getState().auth.userToken).toBe("jwt-token-123")
		);
		expect(localStorage.getItem("userToken")).toBe("jwt-token-123");
	});

	it("показывает сообщение об ошибке при отказе сервера", async () => {
		server.use(
			http.post(`${API}/users/check-email`, () =>
				HttpResponse.json({ available: false })
			),
			http.post(`${API}/auth/login`, () =>
				HttpResponse.json({ error: "Неверные данные" }, { status: 401 })
			)
		);
		renderWithProviders(<Login />);
		await userEvent.type(screen.getByLabelText("Email"), "user@travpe.ru");
		await userEvent.type(screen.getByLabelText("Пароль"), "secret");
		await submit();

		expect(
			await screen.findByText("Произошла неизвестная ошибка")
		).toBeInTheDocument();
		expect(pushMock).not.toHaveBeenCalled();
	});
});
