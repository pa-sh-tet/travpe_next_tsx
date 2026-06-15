import React, { PropsWithChildren } from "react";
import { render } from "@testing-library/react";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { authReducer } from "@/redux/slices/authSlice";
import { postReducer } from "@/redux/slices/postSlice";
import { likesReducer } from "@/redux/slices/likeSlice";
import { userReducer } from "@/redux/slices/userSlice";
import { popupReduser } from "@/redux/slices/popupSlice";
import { gptReducer } from "@/redux/slices/gptSlice";
import { commentReducer } from "@/redux/slices/commentSlice";
import { settingsReducer } from "@/redux/slices/settingsSlice";
import { adminReducer } from "@/redux/slices/adminSlice";

// Собирает store с теми же редьюсерами, что и в приложении,
// но с возможностью задать начальное состояние под конкретный тест.
export function makeStore(preloadedState?: Record<string, unknown>) {
	return configureStore({
		reducer: {
			auth: authReducer,
			posts: postReducer,
			likes: likesReducer,
			user: userReducer,
			popup: popupReduser,
			gpt: gptReducer,
			comments: commentReducer,
			settings: settingsReducer,
			admin: adminReducer
		},
		preloadedState: preloadedState as never
	});
}

export type AppStore = ReturnType<typeof makeStore>;

// Рендерит компонент в окружении, приближенном к реальному приложению:
// с реальным Redux-store. Возвращает store для проверки состояния после действий.
export function renderWithProviders(
	ui: React.ReactElement,
	{
		preloadedState,
		store = makeStore(preloadedState)
	}: { preloadedState?: Record<string, unknown>; store?: AppStore } = {}
) {
	function Wrapper({ children }: PropsWithChildren) {
		return <Provider store={store}>{children}</Provider>;
	}
	return { store, ...render(ui, { wrapper: Wrapper }) };
}
