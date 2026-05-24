import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Theme = "system" | "light" | "dark";
export type Language = "ru" | "en";

interface SettingsState {
	theme: Theme;
	language: Language;
}

const initialState: SettingsState = {
	theme: "system",
	language: "ru"
};

const settingsSlice = createSlice({
	name: "settings",
	initialState,
	reducers: {
		initSettings: (
			state,
			action: PayloadAction<{ theme: Theme; language: Language }>
		) => {
			state.theme = action.payload.theme;
			state.language = action.payload.language;
		},
		setTheme: (state, action: PayloadAction<Theme>) => {
			state.theme = action.payload;
		},
		setLanguage: (state, action: PayloadAction<Language>) => {
			state.language = action.payload;
		}
	}
});

export const { initSettings, setTheme, setLanguage } = settingsSlice.actions;
export const settingsReducer = settingsSlice.reducer;
