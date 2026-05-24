import styles from "@/styles/FullPost.module.scss";
import commentStyles from "@/styles/Comment.module.scss";
import { useDispatch, useSelector } from "react-redux";
import Popup from "./Popup";
import { AppDispatch, RootState } from "@/redux/store";
import {
	closeFullPostPopup,
	openGetToLoginPopup,
	openLocationPopup
} from "@/redux/slices/popupSlice";
import { IPost } from "@/interfaces/Post";
import PostSkeleton from "../PostSkeleton";
import { useLikes } from "@/hooks/useLikes";
import { likePost, unlikePost } from "@/redux/actions/likeActions";
import {
	fetchCommentsByPost,
	createComment
} from "@/redux/actions/commentActions";
import Comment from "@/components/Comment";
import { useEffect, useState } from "react";
import { useTranslation } from "@/utils/i18n";

export default function FullPostPopup() {
	const dispatch = useDispatch<AppDispatch>();
	const [commentText, setCommentText] = useState("");
	const t = useTranslation();

	const {
		statusPostById,
		postDataById
	}: {
		statusPostById: string;
		postDataById: IPost | null;
	} = useSelector((state: RootState) => state.posts);

	const { likes, isLiked, currentUserId }: ReturnType<typeof useLikes> =
		useLikes(postDataById?.id || 0);

	const { userToken }: { userToken: string | null } = useSelector(
		(state: RootState) => state.auth
	);

	const { loading }: { loading: boolean } = useSelector(
		(state: RootState) => state.likes
	);

	const { loading: commentLoading } = useSelector(
		(state: RootState) => state.comments
	);

	const comments = useSelector((state: RootState) =>
		postDataById ? (state.comments.commentsByPost[postDataById.id] ?? []) : []
	);

	const {
		isFullPostPopupOpen
	}: {
		isFullPostPopupOpen: boolean;
		postIdToOpen: number | null;
	} = useSelector((state: RootState) => state.popup);

	useEffect(() => {
		if (postDataById?.id) {
			dispatch(fetchCommentsByPost(postDataById.id));
		}
	}, [dispatch, postDataById?.id]);

	if (!postDataById) return;

	const handleCommentSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		const text = commentText.trim();
		if (!text) return;
		await dispatch(createComment({ postId: postDataById.id, content: text }));
		setCommentText("");
	};

	const date = new Date(postDataById.createdAt);
	const formattedDate = date.toLocaleDateString(t.locale, {
		year: "numeric",
		month: "long",
		day: "numeric"
	});

	const handleLikeClick = () => {
		if (!userToken || !currentUserId) {
			dispatch(openGetToLoginPopup());
			return;
		}
		if (isLiked) {
			const userLike = likes.find(like => like.userId === currentUserId);
			if (userLike) {
				dispatch(unlikePost(userLike.id));
			}
		} else {
			dispatch(likePost({ postId: postDataById.id, userId: currentUserId }));
		}
	};

	const handleClose = () => {
		dispatch(closeFullPostPopup());
	};

	const handleOpenLocationPopup = (locationData: IPost) => {
		dispatch(openLocationPopup(locationData));
	};

	return (
		<Popup isOpen={isFullPostPopupOpen} onClose={handleClose}>
			<div className={styles["full-post__container"]}>
				{statusPostById === "loading" ? (
					<PostSkeleton />
				) : (
					<>
						<div
							className={styles["full-post__image"]}
							style={{ backgroundImage: `url(${postDataById.image})` }}
						></div>
						<div className={styles["full-post__content"]}>
							<div
								className={styles["full-post__location"]}
								onClick={() => handleOpenLocationPopup(postDataById)}
							>
								<div className={styles["full-post__location-icon"]}></div>
								<p className={styles["full-post__location-value"]}>
									{postDataById.location}
								</p>
							</div>
							<div className={styles["full-post__info"]}>
								<div
									className={styles["full-post__avatar"]}
									style={{
										backgroundImage: `url(${postDataById.user.avatar})`
									}}
								></div>
								<div className={styles["full-post__about"]}>
									<p className={styles["full-post__about-author"]}>
										{postDataById.user.username}
									</p>
									<p className={styles["full-post__about-date"]}>
										{formattedDate}
									</p>
								</div>
								<div className={styles["full-post__like"]}>
									{loading ? (
										<div className={styles["full-post__like-loader"]}></div>
									) : (
										<>
											<button
												className={`${styles["full-post__like-button"]} ${
													userToken && isLiked
														? styles["full-post__like-button_active"]
														: ""
												}`}
												onClick={handleLikeClick}
												disabled={loading}
											></button>
											<p className={styles["full-post__like-count"]}>
												{likes.length === 0 ? "" : likes.length}
											</p>
										</>
									)}
								</div>
							</div>
							<div className={styles["full-post__description"]}>
								{postDataById.content}
							</div>
							<div className={commentStyles.comments}>
								<p className={commentStyles.comments__title}>
									{t.comments}{comments.length > 0 && ` (${comments.length})`}
								</p>
								<div className={commentStyles.comments__list}>
									{comments.length === 0 ? (
										<p className={commentStyles.comments__empty}>
											{t.noComments}
										</p>
									) : (
										comments.map(comment => (
											<Comment key={comment.id} comment={comment} />
										))
									)}
								</div>
								{userToken ? (
									<form
										className={commentStyles.comments__form}
										onSubmit={handleCommentSubmit}
									>
										<input
											className={commentStyles.comments__input}
											placeholder={t.writeComment}
											value={commentText}
											onChange={e => setCommentText(e.target.value)}
											maxLength={280}
										/>
										<button
											type="submit"
											className={commentStyles.comments__submit}
											disabled={commentLoading || !commentText.trim()}
										>
											{commentLoading ? "..." : t.send}
										</button>
									</form>
								) : (
									<p className={commentStyles["comments__login-hint"]}>
										{t.loginToComment}
									</p>
								)}
							</div>
						</div>
						{/* <button className={styles["full-post__close"]}></button> */}
					</>
				)}
			</div>
		</Popup>
	);
}
