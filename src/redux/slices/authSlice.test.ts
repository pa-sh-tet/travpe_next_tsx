import { authReducer, logoutUser, setUserToken } from "./authSlice";
import { loginUser, registerUser } from "../actions/authActions";

// Модульное тестирование редьюсера авторизации.
// Проверяется реакция состояния на стадии асинхронных операций (pending/fulfilled/rejected)
// и работа синхронных экшенов (выход, установка токена).
describe("authSlice", () => {
	const initialState = authReducer(undefined, { type: "@@INIT" });

	const userData = {
		id: 1,
		username: "traveler",
		email: "user@travpe.ru",
		token: "jwt-token-123"
	};

	afterEach(() => {
		localStorage.clear();
	});

	it("по умолчанию пользователь не авторизован", () => {
		expect(initialState.userToken).toBeNull();
		expect(initialState.loading).toBe(false);
		expect(initialState.error).toBeNull();
	});

	describe("вход (loginUser)", () => {
		it("loading=true на стадии ожидания ответа", () => {
			const state = authReducer(initialState, loginUser.pending("", {} as never));
			expect(state.loading).toBe(true);
			expect(state.error).toBeNull();
		});

		it("сохраняет токен при успешном входе", () => {
			const state = authReducer(
				initialState,
				loginUser.fulfilled(userData, "", {} as never)
			);
			expect(state.loading).toBe(false);
			expect(state.userToken).toBe("jwt-token-123");
			expect(localStorage.getItem("userToken")).toBe("jwt-token-123");
		});

		it("сохраняет ошибку при неудачном входе", () => {
			const action = {
				type: loginUser.rejected.type,
				payload: "Неверные учётные данные"
			};
			const state = authReducer(initialState, action);
			expect(state.loading).toBe(false);
			expect(state.error).toBe("Неверные учётные данные");
		});
	});

	describe("регистрация (registerUser)", () => {
		it("сохраняет токен при успешной регистрации", () => {
			const state = authReducer(
				initialState,
				registerUser.fulfilled(userData, "", {} as never)
			);
			expect(state.userToken).toBe("jwt-token-123");
		});
	});

	it("logoutUser очищает токен и localStorage", () => {
		const loggedIn = authReducer(
			initialState,
			loginUser.fulfilled(userData, "", {} as never)
		);
		const state = authReducer(loggedIn, logoutUser());
		expect(state.userToken).toBeNull();
		expect(localStorage.getItem("userToken")).toBeNull();
	});

	it("setUserToken устанавливает токен напрямую", () => {
		const state = authReducer(initialState, setUserToken("external-token"));
		expect(state.userToken).toBe("external-token");
	});
});
