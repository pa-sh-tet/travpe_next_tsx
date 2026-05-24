"use client";

import "@/styles/globals.scss";
import Head from "next/head";
import type { AppProps } from "next/app";
import { Provider } from "react-redux";
import { store } from "@/redux/store";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { setUserToken } from "@/redux/slices/authSlice";
import {
	initSettings,
	setTheme,
	Theme,
	Language
} from "@/redux/slices/settingsSlice";
import { kanit, pacifico, poppins, roboto } from "@/utils/fonts";
import { jwtDecode } from "jwt-decode";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
const yandex_map_api_key = process.env.NEXT_PUBLIC_YANDEX_MAPS_API_KEY;

interface DecodedToken {
	exp: number;
	userId: number;
}

// Проверка, истек ли токен
const isTokenValid = (token: string): boolean => {
	try {
		const decoded = jwtDecode<DecodedToken>(token);
		return decoded.exp * 1000 > Date.now();
	} catch (error) {
		console.error("Error decoding token:", error);
		return false;
	}
};

function AppContent({ Component, pageProps, router }: AppProps) {
	const dispatch = useDispatch();
	const theme = useSelector((state: RootState) => state.settings.theme);

	useEffect(() => {
		const token = localStorage.getItem("userToken");
		const publicPaths = ["/login", "/register", "/settings", "/oauth-callback"];
		if (token && isTokenValid(token)) {
			dispatch(setUserToken(token));
		} else {
			dispatch(setUserToken(null));
			localStorage.removeItem("userToken");
			if (!publicPaths.includes(router.pathname)) {
				router.push("/login");
			}
		}

		const savedTheme = (localStorage.getItem("theme") as Theme) || "system";
		const savedLanguage =
			(localStorage.getItem("language") as Language) || "ru";
		dispatch(initSettings({ theme: savedTheme, language: savedLanguage }));
	}, [dispatch, router]);

	useEffect(() => {
		const applyTheme = () => {
			const resolved =
				theme === "system"
					? window.matchMedia("(prefers-color-scheme: dark)").matches
						? "dark"
						: "light"
					: theme;
			document.documentElement.setAttribute("data-theme", resolved);
		};

		applyTheme();

		if (theme === "system") {
			const mq = window.matchMedia("(prefers-color-scheme: dark)");
			mq.addEventListener("change", applyTheme);
			return () => mq.removeEventListener("change", applyTheme);
		}
	}, [theme]);

	return <Component {...pageProps} router={router} />;
}

export default function App({ Component, pageProps, router }: AppProps) {
	return (
		<Provider store={store}>
			<Script
				src={`https://api-maps.yandex.ru/2.1/?apikey=${yandex_map_api_key}&lang=ru_RU`}
				type="text/javascript"
			></Script>
			<Head>
				<link rel="icon" type="image/png" href="/favicon.png" />
			</Head>
			<main
				className={`${poppins.variable} ${pacifico.variable} ${kanit.variable} ${roboto.variable}`}
			>
				<AppContent
					Component={Component}
					pageProps={pageProps}
					router={router}
				/>
			</main>
			<Analytics />
		</Provider>
	);
}
