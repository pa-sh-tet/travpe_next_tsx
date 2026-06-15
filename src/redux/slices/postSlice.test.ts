import { postReducer } from "./postSlice";
import {
	fetchAllPosts,
	createPost,
	updatePost,
	deletePost
} from "../actions/postActions";
import { IPost } from "@/interfaces/Post";

// Модульное тестирование редьюсера постов.
// Проверяются загрузка ленты и локальные изменения списка
// (добавление, обновление, удаление поста) без перезагрузки с сервера.
describe("postsSlice", () => {
	const initialState = postReducer(undefined, { type: "@@INIT" });

	const makePost = (id: number, content = "пост"): IPost =>
		({ id, content, image: "", userId: 1 }) as IPost;

	it("статус по умолчанию idle, списки пусты", () => {
		expect(initialState.status).toBe("idle");
		expect(initialState.allPosts).toEqual([]);
	});

	it("загружает ленту постов и переводит статус в succeded", () => {
		const posts = [makePost(1), makePost(2)];
		const state = postReducer(
			initialState,
			fetchAllPosts.fulfilled(posts, "", undefined)
		);
		expect(state.status).toBe("succeded");
		expect(state.allPosts).toHaveLength(2);
	});

	it("статус loading на стадии ожидания ответа", () => {
		const state = postReducer(initialState, fetchAllPosts.pending("", undefined));
		expect(state.status).toBe("loading");
	});

	it("добавляет новый пост в начало списка", () => {
		const withPosts = postReducer(
			initialState,
			fetchAllPosts.fulfilled([makePost(1)], "", undefined)
		);
		const state = postReducer(
			withPosts,
			createPost.fulfilled(makePost(2, "новый"), "", {})
		);
		expect(state.allPosts[0].id).toBe(2);
		expect(state.allPosts).toHaveLength(2);
	});

	it("обновляет существующий пост по id", () => {
		const withPosts = postReducer(
			initialState,
			fetchAllPosts.fulfilled([makePost(1, "старый")], "", undefined)
		);
		const updated = makePost(1, "обновлённый");
		const state = postReducer(withPosts, updatePost.fulfilled(updated, "", {}));
		expect(state.allPosts[0].content).toBe("обновлённый");
	});

	it("удаляет пост по id (из meta.arg)", () => {
		const withPosts = postReducer(
			initialState,
			fetchAllPosts.fulfilled([makePost(1), makePost(2)], "", undefined)
		);
		const state = postReducer(withPosts, deletePost.fulfilled(undefined, "", 1));
		expect(state.allPosts.map(p => p.id)).toEqual([2]);
	});

	it("статус failed при ошибке загрузки", () => {
		const state = postReducer(
			initialState,
			fetchAllPosts.rejected(new Error("fail"), "", undefined)
		);
		expect(state.status).toBe("failed");
	});
});
