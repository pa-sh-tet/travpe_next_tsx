import { createSlice } from "@reduxjs/toolkit";
import { IComment } from "@/interfaces/Comment";
import {
	fetchCommentsByPost,
	createComment,
	deleteComment
} from "../actions/commentActions";

interface CommentState {
	commentsByPost: Record<number, IComment[]>;
	loading: boolean;
	error: string | null;
}

const initialState: CommentState = {
	commentsByPost: {},
	loading: false,
	error: null
};

const commentSlice = createSlice({
	name: "comments",
	initialState,
	reducers: {},
	extraReducers: builder => {
		builder
			.addCase(fetchCommentsByPost.pending, state => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchCommentsByPost.fulfilled, (state, action) => {
				state.loading = false;
				const { postId, comments } = action.payload;
				state.commentsByPost[postId] = comments;
			})
			.addCase(fetchCommentsByPost.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload as string;
			})
			.addCase(createComment.pending, state => {
				state.loading = true;
			})
			.addCase(createComment.fulfilled, (state, action) => {
				state.loading = false;
				const comment = action.payload;
				if (!state.commentsByPost[comment.postId]) {
					state.commentsByPost[comment.postId] = [];
				}
				state.commentsByPost[comment.postId].push(comment);
			})
			.addCase(createComment.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload as string;
			})
			.addCase(deleteComment.pending, state => {
				state.loading = true;
			})
			.addCase(deleteComment.fulfilled, (state, action) => {
				state.loading = false;
				const { commentId, postId } = action.payload;
				if (state.commentsByPost[postId]) {
					state.commentsByPost[postId] = state.commentsByPost[postId].filter(
						c => c.id !== commentId
					);
				}
			})
			.addCase(deleteComment.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload as string;
			});
	}
});

export const commentReducer = commentSlice.reducer;
