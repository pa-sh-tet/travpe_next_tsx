import { likesReducer } from "./likeSlice";
import { fetchLikesByPost, likePost, unlikePost } from "../actions/likeActions";

// Модульное тестирование редьюсера лайков.
// Лайки хранятся по постам (likesByPost), поэтому важно проверить
// корректность добавления, удаления и группировки.
describe("likesSlice", () => {
	const initialState = likesReducer(undefined, { type: "@@INIT" });

	const like = { id: 5, userId: 1, postId: 2 };

	it("по умолчанию список лайков пуст", () => {
		expect(initialState.likesByPost).toEqual({});
		expect(initialState.loading).toBe(false);
	});

	it("сохраняет лайки конкретного поста после загрузки", () => {
		const state = likesReducer(
			initialState,
			fetchLikesByPost.fulfilled({ postId: 2, likes: [like] }, "", 2)
		);
		expect(state.likesByPost[2]).toHaveLength(1);
		expect(state.likesByPost[2][0]).toEqual(like);
		expect(state.loading).toBe(false);
	});

	it("добавляет новый лайк в список поста", () => {
		const state = likesReducer(
			initialState,
			likePost.fulfilled(like, "", { userId: 1, postId: 2 })
		);
		expect(state.likesByPost[2]).toContainEqual(like);
	});

	it("создаёт список для поста, если лайков ещё не было", () => {
		const state = likesReducer(
			{ likesByPost: {}, loading: false, error: null },
			likePost.fulfilled(like, "", { userId: 1, postId: 2 })
		);
		expect(state.likesByPost[2]).toEqual([like]);
	});

	it("удаляет лайк по id из всех постов", () => {
		const withLike = {
			likesByPost: { 2: [like] },
			loading: false,
			error: null
		};
		const state = likesReducer(withLike, unlikePost.fulfilled(5, "", 5));
		expect(state.likesByPost[2]).toHaveLength(0);
	});

	it("сохраняет ошибку при неудачной загрузке лайков", () => {
		const action = {
			type: fetchLikesByPost.rejected.type,
			payload: "Ошибка загрузки"
		};
		const state = likesReducer(initialState, action);
		expect(state.error).toBe("Ошибка загрузки");
	});
});
