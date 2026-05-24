"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "@/styles/Settings.module.scss";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { setTheme, setLanguage, Theme, Language } from "@/redux/slices/settingsSlice";
import { useTranslation } from "@/utils/i18n";

export default function Settings() {
	const dispatch = useDispatch<AppDispatch>();
	const { theme, language } = useSelector(
		(state: RootState) => state.settings
	);
	const t = useTranslation();

	const handleThemeChange = (value: Theme) => {
		dispatch(setTheme(value));
		localStorage.setItem("theme", value);
	};

	const handleLanguageChange = (value: Language) => {
		dispatch(setLanguage(value));
		localStorage.setItem("language", value);
	};

	const themeOptions: { value: Theme; label: string }[] = [
		{ value: "system", label: t.themeSystem },
		{ value: "light", label: t.themeLight },
		{ value: "dark", label: t.themeDark }
	];

	const languageOptions: { value: Language; label: string }[] = [
		{ value: "ru", label: "Русский" },
		{ value: "en", label: "English" }
	];

	return (
		<div>
			<div>
				<Header />
				<section className={styles.settings}>
					<h1 className={styles.settings__title}>{t.settings}</h1>

					<div className={styles.settings__card}>
						<p className={styles["settings__card-title"]}>{t.themeLabel}</p>
						<div className={styles.settings__options}>
							{themeOptions.map(opt => (
								<label
									key={opt.value}
									className={`${styles.settings__option} ${
										theme === opt.value ? styles.settings__option_active : ""
									}`}
								>
									<input
										type="radio"
										name="theme"
										value={opt.value}
										checked={theme === opt.value}
										onChange={() => handleThemeChange(opt.value)}
									/>
									{opt.label}
								</label>
							))}
						</div>
					</div>

					<div className={styles.settings__card}>
						<p className={styles["settings__card-title"]}>{t.languageLabel}</p>
						<div className={styles.settings__options}>
							{languageOptions.map(opt => (
								<label
									key={opt.value}
									className={`${styles.settings__option} ${
										language === opt.value ? styles.settings__option_active : ""
									}`}
								>
									<input
										type="radio"
										name="language"
										value={opt.value}
										checked={language === opt.value}
										onChange={() => handleLanguageChange(opt.value)}
									/>
									{opt.label}
								</label>
							))}
						</div>
					</div>
				</section>
			</div>
			<Footer />
		</div>
	);
}
