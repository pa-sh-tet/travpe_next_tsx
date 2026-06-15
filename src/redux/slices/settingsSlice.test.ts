import {
	settingsReducer,
	setTheme,
	setLanguage,
	initSettings
} from "./settingsSlice";

// Модульное тестирование редьюсера настроек (тема оформления и язык интерфейса).
describe("settingsSlice", () => {
	const initialState = settingsReducer(undefined, { type: "@@INIT" });

	it("по умолчанию тема системная, язык русский", () => {
		expect(initialState.theme).toBe("system");
		expect(initialState.language).toBe("ru");
	});

	it("меняет тему оформления", () => {
		const state = settingsReducer(initialState, setTheme("dark"));
		expect(state.theme).toBe("dark");
	});

	it("меняет язык интерфейса", () => {
		const state = settingsReducer(initialState, setLanguage("en"));
		expect(state.language).toBe("en");
	});

	it("инициализирует тему и язык одновременно", () => {
		const state = settingsReducer(
			initialState,
			initSettings({ theme: "light", language: "en" })
		);
		expect(state).toEqual({ theme: "light", language: "en" });
	});
});
