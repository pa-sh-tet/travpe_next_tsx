"use client";

import Link from "next/link";
import styles from "@/styles/Login.module.scss";
import React, { useState, FormEvent, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "@/redux/actions/authActions";
import { AppDispatch, RootState } from "@/redux/store";
import { useRouter } from "next/navigation";
import {
	isUsernameAvailable,
	isEmailAvailable
} from "@/redux/actions/userActions";
import { isValidUrl } from "@/utils/functions";
import { useTranslation } from "@/utils/i18n";

function Login() {
	const [username, setUsername] = useState<string>("");
	const [email, setEmail] = useState<string>("");
	const [password, setPassword] = useState<string>("");
	const [avatar, setAvatar] = useState<string>("");

	const [usernameError, setUsernameError] = useState<string>("");
	const [emailError, setEmailError] = useState<string>("");
	const [avatarError, setAvatarError] = useState<string>("");
	const [passwordError, setPasswordError] = useState<string>("");
	const [registerError, setRegisterError] = useState<string>("");

	const dispatch = useDispatch<AppDispatch>();
	const { loading, userToken }: { loading: boolean; userToken: string | null } =
		useSelector((state: RootState) => state.auth);
	const router = useRouter();
	const t = useTranslation();

	const handleRegister = async (e: FormEvent) => {
		e.preventDefault();
		let isValid = true;

		setUsernameError("");
		setEmailError("");
		setPasswordError("");

		if (!username) {
			setUsernameError("Укажите имя");
			isValid = false;
		} else if (username.length < 2 || username.length > 40) {
			setUsernameError("Имя должно быть от 2 до 40 символов");
			isValid = false;
		} else {
			const available = await dispatch(isUsernameAvailable(username)).unwrap();
			if (!available) {
				setUsernameError("Это имя уже занято");
				isValid = false;
			}
		}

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
			const available = await dispatch(isEmailAvailable(email)).unwrap();
			if (!available) {
				setEmailError("Этот email уже зарегистрирован");
				isValid = false;
			}
		}

		if (avatar) {
			if (avatar.length < 4) {
				setAvatarError("Ссылка на аватар должна быть не короче 4 символов");
				isValid = false;
			} else if (!isValidUrl(avatar)) {
				setAvatarError("Укажите корректную ссылку на аватар");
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
			// .unwrap() пробрасывает ошибку отклонённого thunk в catch;
			// без него переход на главную выполнялся даже при неудачной регистрации.
			await dispatch(
				registerUser({ username, email, password, avatar })
			).unwrap();
			router.push("/");
		} catch (error) {
			setRegisterError("Не удалось зарегистрироваться");
			console.error("Ошибка при регистрации:", error);
		}
	};

	useEffect(() => {
		if (userToken !== null) {
			router.push("/");
		}
	}, [router, userToken]);

	if (userToken !== null) {
		return null;
	}

	return (
		<>
			<section className={styles.login}>
				<div className={styles.login__container}>
					<Link href="/" className={styles.login__main}>
						<div className={styles["login__main-icon"]}></div>
						<p className={styles["login__main-text"]}>{t.homePage}</p>
					</Link>
					<Link className={styles["login__logo-link"]} href="/" />
					<h2 className={styles.login__title}>{t.welcomeNew}</h2>
					<form
						className={styles.login__form}
						onSubmit={handleRegister}
						noValidate
					>
						<div className={styles["login__form-item"]}>
							<label htmlFor="name" className={styles.login__label}>
								{t.nameLabel}
							</label>
							<input
								className={styles.login__input}
								placeholder={t.namePlaceholder}
								name="name"
								id="name"
								type="name"
								minLength={2}
								maxLength={40}
								onChange={e => setUsername(e.target.value)}
								required
								autoComplete="name"
							/>
							{usernameError && (
								<span className={styles.login__error}>{usernameError}</span>
							)}
						</div>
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
								minLength={2}
								onChange={e => setEmail(e.target.value)}
								required
								autoComplete="email"
							/>
							{emailError && (
								<span className={styles.login__error}>{emailError}</span>
							)}
						</div>
						<div className={styles["login__form-item"]}>
							<label htmlFor="avatar" className={styles.login__label}>
								{t.avatarLabel}
							</label>
							<input
								placeholder={t.avatarPlaceholder}
								className={styles.login__input}
								name="avatar"
								id="avatar"
								type="url"
								onChange={e => setAvatar(e.target.value)}
								autoComplete="avatar"
							/>
							{avatarError && (
								<span className={styles.login__error}>{avatarError}</span>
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
								minLength={2}
								maxLength={40}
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
							{loading ? <div className={styles.loader}></div> : t.registerBtn}
						</button>
						<span className={styles.login__error}>{registerError}</span>
						<p className={styles.login__text}>{t.forgotPassword}</p>
						<p className={styles.login__divider}>{t.or}</p>
						<a
							href={`${process.env.NEXT_PUBLIC_URL}/api/auth/yandex`}
							className={styles.login__yandex}
						>
							<span className={styles["login__yandex-icon"]} />
							{t.loginWithYandex}
						</a>
					</form>
					<p className={styles.login__register}>
						{t.hasAccount}
						<Link className={styles.login__link} href="/login">
							{t.toLogin}
						</Link>
					</p>
				</div>
			</section>
		</>
	);
}

export default Login;
