import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { api_url } from "@/utils/api";
import {
	IAdminUser,
	IAdminPost,
	IAdminComment
} from "@/redux/slices/adminSlice";

const API_URL = `${api_url}/admin`;
const getToken = () => localStorage.getItem("userToken");
const authHeader = () => ({ Authorization: `Bearer ${getToken()}` });

export const fetchAdminUsers = createAsyncThunk<IAdminUser[], void>(
	"admin/fetchUsers",
	async (_, thunkAPI) => {
		try {
			const res = await axios.get(`${API_URL}/users`, {
				headers: authHeader()
			});
			return res.data;
		} catch {
			return thunkAPI.rejectWithValue("Ошибка загрузки пользователей");
		}
	}
);

export const fetchAdminPosts = createAsyncThunk<IAdminPost[], void>(
	"admin/fetchPosts",
	async (_, thunkAPI) => {
		try {
			const res = await axios.get(`${API_URL}/posts`, {
				headers: authHeader()
			});
			return res.data;
		} catch {
			return thunkAPI.rejectWithValue("Ошибка загрузки постов");
		}
	}
);

export const fetchAdminComments = createAsyncThunk<IAdminComment[], void>(
	"admin/fetchComments",
	async (_, thunkAPI) => {
		try {
			const res = await axios.get(`${API_URL}/comments`, {
				headers: authHeader()
			});
			return res.data;
		} catch {
			return thunkAPI.rejectWithValue("Ошибка загрузки комментариев");
		}
	}
);

export const adminBlockUser = createAsyncThunk<{ id: number; isBlocked: boolean }, number>(
	"admin/blockUser",
	async (id, thunkAPI) => {
		try {
			const res = await axios.patch(
				`${API_URL}/users/${id}/block`,
				{},
				{ headers: authHeader() }
			);
			return res.data;
		} catch {
			return thunkAPI.rejectWithValue("Ошибка блокировки пользователя");
		}
	}
);

export const adminUnblockUser = createAsyncThunk<{ id: number; isBlocked: boolean }, number>(
	"admin/unblockUser",
	async (id, thunkAPI) => {
		try {
			const res = await axios.patch(
				`${API_URL}/users/${id}/unblock`,
				{},
				{ headers: authHeader() }
			);
			return res.data;
		} catch {
			return thunkAPI.rejectWithValue("Ошибка разблокировки пользователя");
		}
	}
);

export const adminDeletePost = createAsyncThunk<number, number>(
	"admin/deletePost",
	async (id, thunkAPI) => {
		try {
			await axios.delete(`${API_URL}/posts/${id}`, { headers: authHeader() });
			return id;
		} catch {
			return thunkAPI.rejectWithValue("Ошибка удаления поста");
		}
	}
);

export const adminDeleteComment = createAsyncThunk<number, number>(
	"admin/deleteComment",
	async (id, thunkAPI) => {
		try {
			await axios.delete(`${API_URL}/comments/${id}`, {
				headers: authHeader()
			});
			return id;
		} catch {
			return thunkAPI.rejectWithValue("Ошибка удаления комментария");
		}
	}
);
