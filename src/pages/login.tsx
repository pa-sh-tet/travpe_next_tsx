"use client";

import Link from "next/link";
import styles from "@/styles/Login.module.scss";
import React, { useEffect, useState, FormEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "@/redux/actions/authActions";
import { AppDispatch, RootState } from "@/redux/store";
import { useRouter } from "next/navigation";
import { isEmailAvailable } from "@/redux/actions/userActions";
import { useTranslation } from "@/utils/i18n";

function Login() {
	const [email, setEmail] = useState<string>("");
	const [password, setPassword] = useState<string>("");
	const [emailError, setEmailError] = useState<string>("");
	const [passwordError, setPasswordError] = useState<string>("");
	const [loginError, setLoginError] = useState<string>("");

	const { loading, userToken }: { loading: boolean; userToken: string | null } =
		useSelector((state: RootState) => state.auth);

	const router = useRouter();
	const dispatch = useDispatch<AppDispatch>();
	const t = useTranslation();

	useEffect(() => {
		if (userToken !== null) {
			router.push("/");
		}
	}, [router, userToken]);

	const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		let isValid = true;
		setEmailError("");
		setPasswordError("");
		setLoginError("");

		if (!email) {
			setEmailError("Укажите email");
			isValid = false;
		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			setEmailError("Некорректный формат email");
			isValid = false;
		} else if (email.length < 2) {
			setEmailError("Email должен быть не короче 2 символов");
			isValid = false;
		} else {
			const available: boolean = await dispatch(
				isEmailAvailable(email)
			).unwrap();
			if (available) {
				setEmailError("Пользователь с таким email не найден");
				isValid = false;
			}
		}

		if (!password) {
			setPasswordError("Укажите пароль");
			isValid = false;
		} else if (password.length < 4) {
			setPasswordError("Пароль должен быть не короче 4 символов");
			isValid = false;
		}

		if (!isValid) return;

		try {
			setLoginError("");
			await dispatch(loginUser({ email, password })).unwrap();
		} catch (error: unknown) {
			if (typeof error === "string") {
				setLoginError(error);
			} else {
				setLoginError("Произошла неизвестная ошибка");
			}
		}
	};

	return (
		<>
			<section className={styles.login}>
				<div className={styles.login__container}>
					<Link href="/" className={styles.login__main}>
						<div className={styles["login__main-icon"]}></div>
						<p className={styles["login__main-text"]}>{t.homePage}</p>
					</Link>
					<Link className={styles["login__logo-link"]} href="/" />
					<h2 className={styles.login__title}>{t.welcomeBack}</h2>
					<form
						className={styles.login__form}
						onSubmit={handleLogin}
						noValidate
					>
						<div className={styles["login__form-item"]}>
							<label htmlFor="email" className={styles.login__label}>
								Email
							</label>
							<input
								className={styles.login__input}
								placeholder={t.emailPlaceholder}
								name="email"
								id="email"
								type="email"
								onChange={e => setEmail(e.target.value)}
								required
								autoComplete="email"
							/>
							{emailError && (
								<p className={styles.login__error}>{emailError}</p>
							)}
						</div>
						<div className={styles["login__form-item"]}>
							<label htmlFor="password" className={styles.login__label}>
								{t.passwordLabel}
							</label>
							<input
								className={styles.login__input}
								placeholder={t.passwordPlaceholder}
								name="password"
								id="password"
								type="password"
								onChange={e => setPassword(e.target.value)}
								autoComplete="current-password"
								required
							/>
							{passwordError && (
								<span className={styles.login__error}>{passwordError}</span>
							)}
						</div>
						<button
							className={styles.login__button}
							type="submit"
							disabled={loading}
						>
							{loading ? <div className={styles.loader}></div> : t.loginBtn}
						</button>
						{loginError && (
							<span
								style={{ margin: "10px auto 0 auto" }}
								className={styles.login__error}
							>
								{loginError}
							</span>
						)}
						<p className={styles.login__text}>{t.forgotPassword}</p>
						<p className={styles.login__divider}>или</p>
						<a
							href={`${process.env.NEXT_PUBLIC_URL}/api/auth/yandex`}
							className={styles.login__yandex}
						>
							<span className={styles["login__yandex-logo"]}>Я</span>
							{t.loginWithYandex}
						</a>
					</form>
					<p className={styles.login__register}>
						{t.noAccount}
						<Link className={styles.login__link} href="/register">
							{t.toRegister}
						</Link>
					</p>
				</div>
			</section>
		</>
	);
}

export default Login;
