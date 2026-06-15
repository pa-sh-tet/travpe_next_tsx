import {
	popupReduser,
	openCreatePostPopup,
	closeCreatePostPopup,
	openDeletePostPopup,
	closeDeletePostPopup,
	openEditPostPopup,
	closeEditPostPopup,
	openLocationPopup,
	closeLocationPopup
} from "./popupSlice";
import { IPost } from "@/interfaces/Post";

// Модульное тестирование редьюсера управления всплывающими окнами (попапами).
// Проверяется корректность переходов состояния и сопутствующих идентификаторов.
describe("popupSlice", () => {
	const initialState = popupReduser(undefined, { type: "@@INIT" });

	it("по умолчанию все попапы закрыты", () => {
		expect(initialState.isCreatePostPopupOpen).toBe(false);
		expect(initialState.postIdToDelete).toBeNull();
		expect(initialState.selectedLocation).toBeNull();
	});

	it("открывает и закрывает попап создания поста", () => {
		const opened = popupReduser(initialState, openCreatePostPopup());
		expect(opened.isCreatePostPopupOpen).toBe(true);

		const closed = popupReduser(opened, closeCreatePostPopup());
		expect(closed.isCreatePostPopupOpen).toBe(false);
	});

	it("сохраняет id поста при открытии попапа удаления и сбрасывает при закрытии", () => {
		const opened = popupReduser(initialState, openDeletePostPopup(42));
		expect(opened.isDeletePostPopupOpen).toBe(true);
		expect(opened.postIdToDelete).toBe(42);

		const closed = popupReduser(opened, closeDeletePostPopup());
		expect(closed.isDeletePostPopupOpen).toBe(false);
		expect(closed.postIdToDelete).toBeNull();
	});

	it("сохраняет id поста при открытии попапа редактирования", () => {
		const opened = popupReduser(initialState, openEditPostPopup(7));
		expect(opened.postIdToUpdate).toBe(7);

		const closed = popupReduser(opened, closeEditPostPopup());
		expect(closed.postIdToUpdate).toBeNull();
	});

	it("сохраняет выбранную локацию при открытии попапа карты", () => {
		const post = { id: 1, location: "Париж" } as IPost;
		const opened = popupReduser(initialState, openLocationPopup(post));
		expect(opened.isLocationPopupOpen).toBe(true);
		expect(opened.selectedLocation).toEqual(post);

		const closed = popupReduser(opened, closeLocationPopup());
		expect(closed.selectedLocation).toBeNull();
	});
});
