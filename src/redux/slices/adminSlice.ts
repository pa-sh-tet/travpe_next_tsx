import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
	fetchAdminUsers,
	fetchAdminPosts,
	fetchAdminComments,
	adminBlockUser,
	adminUnblockUser,
	adminDeletePost,
	adminDeleteComment
} from "../actions/adminActions";

export interface IAdminUser {
	id: number;
	username: string;
	email: string;
	avatar?: string;
	role: string;
	isBlocked: boolean;
	createdAt: string;
	_count: { posts: number };
}

export interface IAdminPost {
	id: number;
	content: string;
	image: string;
	location: string | null;
	createdAt: string;
	user: { id: number; username: string };
}

export interface IAdminComment {
	id: number;
	content: string;
	createdAt: string;
	user: { id: number; username: string };
	post: { id: number };
}

interface AdminState {
	users: IAdminUser[];
	posts: IAdminPost[];
	comments: IAdminComment[];
	loading: boolean;
	error: string | null;
}

const initialState: AdminState = {
	users: [],
	posts: [],
	comments: [],
	loading: false,
	error: null
};

const adminSlice = createSlice({
	name: "admin",
	initialState,
	reducers: {},
	extraReducers: builder => {
		builder
			.addCase(fetchAdminUsers.pending, state => {
				state.loading = true;
				state.error = null;
			})
			.addCase(
				fetchAdminUsers.fulfilled,
				(state, action: PayloadAction<IAdminUser[]>) => {
					state.loading = false;
					state.users = action.payload;
				}
			)
			.addCase(fetchAdminUsers.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload as string;
			})
			.addCase(
				fetchAdminPosts.fulfilled,
				(state, action: PayloadAction<IAdminPost[]>) => {
					state.posts = action.payload;
				}
			)
			.addCase(
				fetchAdminComments.fulfilled,
				(state, action: PayloadAction<IAdminComment[]>) => {
					state.comments = action.payload;
				}
			)
			.addCase(
				adminBlockUser.fulfilled,
				(state, action: PayloadAction<{ id: number; isBlocked: boolean }>) => {
					const user = state.users.find(u => u.id === action.payload.id);
					if (user) user.isBlocked = true;
				}
			)
			.addCase(
				adminUnblockUser.fulfilled,
				(state, action: PayloadAction<{ id: number; isBlocked: boolean }>) => {
					const user = state.users.find(u => u.id === action.payload.id);
					if (user) user.isBlocked = false;
				}
			)
			.addCase(
				adminDeletePost.fulfilled,
				(state, action: PayloadAction<number>) => {
					state.posts = state.posts.filter(p => p.id !== action.payload);
				}
			)
			.addCase(
				adminDeleteComment.fulfilled,
				(state, action: PayloadAction<number>) => {
					state.comments = state.comments.filter(c => c.id !== action.payload);
				}
			);
	}
});

export const adminReducer = adminSlice.reducer;
