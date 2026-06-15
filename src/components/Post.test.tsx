import React from "react";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { server, API } from "../../test/server";
import { renderWithProviders } from "../../test/test-utils";
import { IPost } from "@/interfaces/Post";
import Post from "./Post";

// Карточка поста показывается на главной ("/"), поэтому маршрут фиксируем.
jest.mock("next/router", () => ({
	useRouter: () => ({ query: {}, pathname: "/" })
}));
// Упрощаем next/link до обычной ссылки, чтобы не поднимать контекст роутера.
jest.mock("next/link", () => {
	const Link = ({ children }: { children: React.ReactNode }) => <>{children}</>;
	Link.displayName = "Link";
	return Link;
});

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
	server.resetHandlers();
	localStorage.clear();
});
afterAll(() => server.close());

const post: IPost = {
	id: 10,
	content: "Поездка в горы",
	image: "https://travpe.ru/img.jpg",
	userId: 1,
	location: "Алтай",
	user: { id: 1, username: "traveler", avatar: "" },
	createdAt: "2025-01-01T00:00:00.000Z"
};

// При монтировании хук useLikes запрашивает лайки поста — отвечаем пустым списком.
const stubLikesFetch = () =>
	server.use(http.get(`${API}/likes/${post.id}`, () => HttpResponse.json([])));

// Интеграционное тестирование карточки поста: поведение кнопки лайка
// зависит от того, авторизован ли пользователь.
describe("Компонент Post — лайк", () => {
	it("неавторизованный пользователь видит предложение войти", async () => {
		stubLikesFetch();
		const { store } = renderWithProviders(<Post post={post} />, {
			preloadedState: { auth: { userToken: null }, user: { user: null } }
		});

		const likeButton = await screen.findByRole("button");
		await userEvent.click(likeButton);

		expect(store.getState().popup.isGetToLoginPopupOpen).toBe(true);
		expect(store.getState().likes.likesByPost[post.id] ?? []).toHaveLength(0);
	});

	it("авторизованный пользователь ставит лайк (запрос к API)", async () => {
		stubLikesFetch();
		server.use(
			http.post(`${API}/likes`, () =>
				HttpResponse.json({ id: 99, userId: 1, postId: post.id })
			)
		);
		const { store } = renderWithProviders(<Post post={post} />, {
			preloadedState: {
				auth: { userToken: "token" },
				user: { user: { id: 1, username: "traveler", avatar: "" } }
			}
		});

		const likeButton = await screen.findByRole("button");
		await userEvent.click(likeButton);

		await waitFor(() =>
			expect(store.getState().likes.likesByPost[post.id]).toHaveLength(1)
		);
		expect(store.getState().popup.isGetToLoginPopupOpen).toBe(false);
	});
});
