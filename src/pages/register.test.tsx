import React from "react";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { server, API } from "../../test/server";
import { renderWithProviders } from "../../test/test-utils";
import Register from "./register";

const pushMock = jest.fn();
jest.mock("next/navigation", () => ({
	useRouter: () => ({ push: pushMock })
}));

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
	server.resetHandlers();
	pushMock.mockClear();
	localStorage.clear();
});
afterAll(() => server.close());

// Обработчики, разрешающие проверку доступности имени и email (по умолчанию свободны).
const allowAvailability = () =>
	server.use(
		http.post(`${API}/users/check-username`, () =>
			HttpResponse.json({ available: true })
		),
		http.post(`${API}/users/check-email`, () =>
			HttpResponse.json({ available: true })
		)
	);

// Интеграционное тестирование формы регистрации: валидация имени, email,
// ссылки на аватар и пароля, а также успешная отправка с обращением к API.
describe("Форма регистрации (register)", () => {
	const submit = () =>
		userEvent.click(screen.getByRole("button", { name: /создать аккаунт/i }));

	it("показывает ошибки при отправке пустой формы", async () => {
		renderWithProviders(<Register />);
		await submit();

		expect(await screen.findByText("Укажите имя")).toBeInTheDocument();
		expect(screen.getByText("Укажите email")).toBeInTheDocument();
		expect(screen.getByText("Укажите пароль")).toBeInTheDocument();
	});

	it("сообщает, что имя уже занято", async () => {
		server.use(
			http.post(`${API}/users/check-username`, () =>
				HttpResponse.json({ available: false })
			),
			http.post(`${API}/users/check-email`, () =>
				HttpResponse.json({ available: true })
			)
		);
		renderWithProviders(<Register />);
		await userEvent.type(screen.getByLabelText("Имя"), "occupied");
		await userEvent.type(screen.getByLabelText("Email"), "new@travpe.ru");
		await userEvent.type(screen.getByLabelText("Пароль"), "secret");
		await submit();

		expect(await screen.findByText("Это имя уже занято")).toBeInTheDocument();
	});

	it("сообщает о некорректной ссылке на аватар", async () => {
		allowAvailability();
		renderWithProviders(<Register />);
		await userEvent.type(screen.getByLabelText("Имя"), "traveler");
		await userEvent.type(screen.getByLabelText("Email"), "new@travpe.ru");
		await userEvent.type(
			screen.getByLabelText(/Аватар/),
			"не-ссылка-на-картинку"
		);
		await userEvent.type(screen.getByLabelText("Пароль"), "secret");
		await submit();

		expect(
			await screen.findByText("Укажите корректную ссылку на аватар")
		).toBeInTheDocument();
	});

	it("успешно регистрирует пользователя и переходит на главную", async () => {
		allowAvailability();
		server.use(
			http.post(`${API}/auth/register`, () =>
				HttpResponse.json({
					id: 2,
					username: "traveler",
					email: "new@travpe.ru",
					token: "new-token"
				})
			)
		);
		renderWithProviders(<Register />);
		await userEvent.type(screen.getByLabelText("Имя"), "traveler");
		await userEvent.type(screen.getByLabelText("Email"), "new@travpe.ru");
		await userEvent.type(screen.getByLabelText("Пароль"), "secret");
		await submit();

		await waitFor(() => expect(pushMock).toHaveBeenCalledWith("/"));
	});

	it("при ошибке сервера показывает сообщение и не переходит на главную", async () => {
		allowAvailability();
		server.use(
			http.post(`${API}/auth/register`, () =>
				HttpResponse.json({ error: "Сервер недоступен" }, { status: 500 })
			)
		);
		renderWithProviders(<Register />);
		await userEvent.type(screen.getByLabelText("Имя"), "traveler");
		await userEvent.type(screen.getByLabelText("Email"), "new@travpe.ru");
		await userEvent.type(screen.getByLabelText("Пароль"), "secret");
		await submit();

		// Ожидаемое корректное поведение: сообщение об ошибке и отсутствие перехода.
		expect(
			await screen.findByText("Не удалось зарегистрироваться")
		).toBeInTheDocument();
		expect(pushMock).not.toHaveBeenCalled();
	});
});
