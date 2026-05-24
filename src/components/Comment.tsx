import styles from "@/styles/Comment.module.scss";
import { IComment } from "@/interfaces/Comment";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { deleteComment } from "@/redux/actions/commentActions";

export default function Comment({ comment }: { comment: IComment }) {
	const dispatch = useDispatch<AppDispatch>();
	const currentUserId = useSelector(
		(state: RootState) => state.user.user?.id
	);

	const date = new Date(comment.createdAt);
	const formattedDate = date.toLocaleDateString("ru-RU", {
		day: "numeric",
		month: "short"
	});

	const handleDelete = () => {
		dispatch(deleteComment({ commentId: comment.id, postId: comment.postId }));
	};

	return (
		<div className={styles.comment}>
			<Link href={`/profile/${comment.user.id}`}>
				<div
					className={styles.comment__avatar}
					style={{ backgroundImage: `url(${comment.user.avatar})` }}
				/>
			</Link>
			<div className={styles.comment__body}>
				<div className={styles.comment__header}>
					<Link
						href={`/profile/${comment.user.id}`}
						className={styles.comment__author}
					>
						{comment.user.username}
					</Link>
					<span className={styles.comment__date}>{formattedDate}</span>
				</div>
				<p className={styles.comment__text}>{comment.content}</p>
			</div>
			{currentUserId === comment.userId && (
				<button className={styles.comment__delete} onClick={handleDelete}>
					✕
				</button>
			)}
		</div>
	);
}
