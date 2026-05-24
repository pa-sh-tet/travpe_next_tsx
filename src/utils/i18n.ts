import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

export interface Translations {
	// locale
	locale: string;
	// nav
	home: string;
	profile: string;
	settings: string;
	logout: string;
	login: string;
	// gigachat
	loading: string;
	whereToGo: string;
	recommendation: string;
	clear: string;
	// index page
	popularPlaces: string;
	// profile
	visitedPlaces: string;
	recentPosts: string;
	addPost: string;
	// comments
	comments: string;
	noComments: string;
	writeComment: string;
	send: string;
	loginToComment: string;
	commentCount: (n: number) => string;
	// create post popup
	newPost: string;
	publish: string;
	postText: string;
	imageUrl: string;
	// edit post popup
	editPost: string;
	save: string;
	// delete post popup
	deletePost: string;
	deleteAction: string;
	confirmDeletePost: string;
	// edit user popup
	editProfile: string;
	nameLabel: string;
	avatarUrl: string;
	// get to login popup
	notLoggedIn: string;
	loginAction: string;
	authRequired: string;
	// settings page
	themeLabel: string;
	themeSystem: string;
	themeLight: string;
	themeDark: string;
	languageLabel: string;
	// admin panel
	admin: string;
	adminUsers: string;
	adminPosts: string;
	adminComments: string;
	block: string;
	unblock: string;
	blocked: string;
	active: string;
	postsCount: string;
	accessDenied: string;
	// login / register page
	welcomeBack: string;
	welcomeNew: string;
	emailPlaceholder: string;
	passwordLabel: string;
	passwordPlaceholder: string;
	loginBtn: string;
	forgotPassword: string;
	noAccount: string;
	toRegister: string;
	namePlaceholder: string;
	avatarLabel: string;
	avatarPlaceholder: string;
	registerBtn: string;
	hasAccount: string;
	toLogin: string;
	homePage: string;
	loginWithYandex: string;
	signingIn: string;
	or: string;
}

const ru: Translations = {
	locale: "ru-RU",
	home: "Главная",
	profile: "Профиль",
	settings: "Настройки",
	logout: "Выйти",
	login: "Войти",
	loading: "Загрузка...",
	whereToGo: "Куда мне поехать?",
	recommendation: "Рекомендация:",
	clear: "Очистить",
	popularPlaces: "Популярные места",
	visitedPlaces: "Посещённые места",
	recentPosts: "Недавние посты",
	addPost: "Добавить пост",
	comments: "Комментарии",
	noComments: "Комментариев пока нет",
	writeComment: "Написать комментарий...",
	send: "Отправить",
	loginToComment: "Войдите, чтобы оставить комментарий",
	commentCount: (n: number) =>
		n === 1 ? "комментарий" : n < 5 ? "комментария" : "комментариев",
	newPost: "Новый пост",
	publish: "ОПУБЛИКОВАТЬ",
	postText: "Текст поста",
	imageUrl: "Ссылка на изображение",
	editPost: "Редактировать пост",
	save: "СОХРАНИТЬ",
	deletePost: "Удалить пост",
	deleteAction: "УДАЛИТЬ",
	confirmDeletePost: "Вы уверены, что хотите удалить этот пост?",
	editProfile: "Редактировать профиль",
	nameLabel: "Имя",
	avatarUrl: "Ссылка на аватар",
	notLoggedIn: "Вы не вошли в аккаунт",
	loginAction: "Войти",
	authRequired: "Это действие доступно только авторизованным пользователям.",
	admin: "Админ",
	adminUsers: "Пользователи",
	adminPosts: "Посты",
	adminComments: "Комментарии",
	block: "Заблокировать",
	unblock: "Разблокировать",
	blocked: "Заблокирован",
	active: "Активен",
	postsCount: "постов",
	accessDenied: "Нет доступа",
	themeLabel: "Тема",
	themeSystem: "Системная",
	themeLight: "Светлая",
	themeDark: "Тёмная",
	languageLabel: "Язык",
	welcomeBack: "Рады вас видеть!",
	welcomeNew: "Добро пожаловать!",
	emailPlaceholder: "Введите email",
	passwordLabel: "Пароль",
	passwordPlaceholder: "Введите пароль",
	loginBtn: "ВОЙТИ",
	forgotPassword: "Забыли пароль?",
	noAccount: "Нет аккаунта?",
	toRegister: "Зарегистрироваться",
	namePlaceholder: "Введите имя",
	avatarLabel: "Аватар* (необязательно)",
	avatarPlaceholder: "Введите ссылку на аватар",
	registerBtn: "СОЗДАТЬ АККАУНТ",
	hasAccount: "Уже есть аккаунт?",
	toLogin: "Войти",
	homePage: "Главная",
	loginWithYandex: "Войти с Яндекс ID",
	signingIn: "Выполняется вход...",
	or: "или"
};

const en: Translations = {
	locale: "en-US",
	home: "Home",
	profile: "Profile",
	settings: "Settings",
	logout: "Logout",
	login: "Login",
	loading: "Loading...",
	whereToGo: "Where should I go?",
	recommendation: "Recommendation:",
	clear: "Clear",
	popularPlaces: "Popular places",
	visitedPlaces: "Visited places",
	recentPosts: "Recent posts",
	addPost: "Add post",
	comments: "Comments",
	noComments: "No comments yet",
	writeComment: "Write a comment...",
	send: "Send",
	loginToComment: "Log in to leave a comment",
	commentCount: (n: number) => (n === 1 ? "comment" : "comments"),
	newPost: "New post",
	publish: "PUBLISH",
	postText: "Post text",
	imageUrl: "Image URL",
	editPost: "Edit post",
	save: "SAVE",
	deletePost: "Delete post",
	deleteAction: "DELETE",
	confirmDeletePost: "Are you sure you want to delete this post?",
	editProfile: "Edit profile",
	nameLabel: "Name",
	avatarUrl: "Avatar URL",
	notLoggedIn: "You are not logged in",
	loginAction: "Log in",
	authRequired: "This action is only available to logged in users.",
	admin: "Admin",
	adminUsers: "Users",
	adminPosts: "Posts",
	adminComments: "Comments",
	block: "Block",
	unblock: "Unblock",
	blocked: "Blocked",
	active: "Active",
	postsCount: "posts",
	accessDenied: "Access denied",
	themeLabel: "Theme",
	themeSystem: "System",
	themeLight: "Light",
	themeDark: "Dark",
	languageLabel: "Language",
	welcomeBack: "Welcome back!",
	welcomeNew: "Welcome!",
	emailPlaceholder: "Enter email",
	passwordLabel: "Password",
	passwordPlaceholder: "Enter password",
	loginBtn: "LOG IN",
	forgotPassword: "Forgot password?",
	noAccount: "No account?",
	toRegister: "Sign up",
	namePlaceholder: "Enter name",
	avatarLabel: "Avatar* (optional)",
	avatarPlaceholder: "Enter avatar URL",
	registerBtn: "CREATE ACCOUNT",
	hasAccount: "Already have an account?",
	toLogin: "Log in",
	homePage: "Home",
	loginWithYandex: "Sign in with Yandex ID",
	signingIn: "Signing in...",
	or: "or"
};

const translations: Record<string, Translations> = { ru, en };

export function useTranslation(): Translations {
	const language = useSelector((state: RootState) => state.settings.language);
	return translations[language] ?? ru;
}
