import { createAsyncThunk } from "@reduxjs/toolkit";
import { api_url } from "@/utils/api";
import { IComment } from "@/interfaces/Comment";

const API_URL = `${api_url}/comments`;

export const fetchCommentsByPost = createAsyncThunk<
	{ postId: number; comments: IComment[] },
	number
>("comments/fetchByPost", async (postId, { rejectWithValue }) => {
	try {
		const response = await fetch(`${API_URL}/${postId}`);
		const data = await response.json();
		if (!response.ok)
			throw new Error(data.error || "Ошибка загрузки комментариев");
		return { postId, comments: data };
	} catch (error) {
		return rejectWithValue(error);
	}
});

export const createComment = createAsyncThunk<
	IComment,
	{ postId: number; content: string }
>("comments/create", async ({ postId, content }, { rejectWithValue }) => {
	try {
		const response = await fetch(API_URL, {
			method: "POST",
			headers: {
				Authorization: `Bearer ${localStorage.getItem("userToken")}`,
				"Content-Type": "application/json"
			},
			body: JSON.stringify({ postId, content })
		});
		const data = await response.json();
		if (!response.ok)
			throw new Error(data.error || "Ошибка при создании комментария");
		return data;
	} catch (error) {
		return rejectWithValue(error);
	}
});

export const deleteComment = createAsyncThunk<
	{ commentId: number; postId: number },
	{ commentId: number; postId: number }
>("comments/delete", async ({ commentId, postId }, { rejectWithValue }) => {
	try {
		const response = await fetch(`${API_URL}/${commentId}`, {
			method: "DELETE",
			headers: {
				Authorization: `Bearer ${localStorage.getItem("userToken")}`,
				"Content-Type": "application/json"
			}
		});
		if (!response.ok) {
			const data = await response.json();
			throw new Error(data.error || "Ошибка при удалении комментария");
		}
		return { commentId, postId };
	} catch (error) {
		return rejectWithValue(error);
	}
});
