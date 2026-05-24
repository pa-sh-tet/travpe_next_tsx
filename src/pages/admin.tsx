"use client";

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import {
	fetchAdminUsers,
	fetchAdminPosts,
	fetchAdminComments,
	adminBlockUser,
	adminUnblockUser,
	adminDeletePost,
	adminDeleteComment
} from "@/redux/actions/adminActions";
import { IAdminUser, IAdminPost, IAdminComment } from "@/redux/slices/adminSlice";
import styles from "@/styles/Admin.module.scss";
import { useTranslation } from "@/utils/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type Tab = "users" | "posts" | "comments";

export default function AdminPage() {
	const dispatch = useDispatch<AppDispatch>();
	const t = useTranslation();
	const [tab, setTab] = useState<Tab>("users");

	const currentUser = useSelector((state: RootState) => state.user.user);
	const { users, posts, comments, loading } = useSelector(
		(state: RootState) => state.admin
	);

	const isAdmin = currentUser?.role === "ADMIN";

	useEffect(() => {
		if (!isAdmin) return;
		dispatch(fetchAdminUsers());
		dispatch(fetchAdminPosts());
		dispatch(fetchAdminComments());
	}, [dispatch, isAdmin]);

	const handleBlock = (user: IAdminUser) => {
		if (user.isBlocked) {
			dispatch(adminUnblockUser(user.id));
		} else {
			if (window.confirm(`Заблокировать ${user.username}?`)) {
				dispatch(adminBlockUser(user.id));
			}
		}
	};

	const handleDeletePost = (post: IAdminPost) => {
		if (window.confirm(`Удалить пост #${post.id}?`)) {
			dispatch(adminDeletePost(post.id));
		}
	};

	const handleDeleteComment = (comment: IAdminComment) => {
		if (window.confirm(`Удалить комментарий #${comment.id}?`)) {
			dispatch(adminDeleteComment(comment.id));
		}
	};

	const formatDate = (iso: string) =>
		new Date(iso).toLocaleDateString(t.locale, {
			day: "numeric",
			month: "short",
			year: "numeric"
		});

	return (
		<>
			<Header />
			<div className={styles.admin}>
				{!isAdmin ? (
					<div className={styles.admin__denied}>{t.accessDenied}</div>
				) : (
					<>
						<div className={styles.admin__header}>
							<h1 className={styles.admin__title}>{t.admin}</h1>
							<p className={styles.admin__subtitle}>
								{users.length} {t.adminUsers.toLowerCase()} ·{" "}
								{posts.length} {t.adminPosts.toLowerCase()} ·{" "}
								{comments.length} {t.adminComments.toLowerCase()}
							</p>
						</div>

						<div className={styles.admin__tabs}>
							<button
								className={`${styles.admin__tab} ${tab === "users" ? styles.admin__tab_active : ""}`}
								onClick={() => setTab("users")}
							>
								{t.adminUsers}
							</button>
							<button
								className={`${styles.admin__tab} ${tab === "posts" ? styles.admin__tab_active : ""}`}
								onClick={() => setTab("posts")}
							>
								{t.adminPosts}
							</button>
							<button
								className={`${styles.admin__tab} ${tab === "comments" ? styles.admin__tab_active : ""}`}
								onClick={() => setTab("comments")}
							>
								{t.adminComments}
							</button>
						</div>

						{loading && <p className={styles.admin__empty}>{t.loading}</p>}

						{!loading && tab === "users" && (
							<div className={styles.admin__block}>
								{users.length === 0 ? (
									<p className={styles.admin__empty}>{t.noComments}</p>
								) : (
									<table className={styles.admin__table}>
										<thead>
											<tr>
												<th className={styles.admin__th}>
													{t.adminUsers}
												</th>
												<th className={styles.admin__th}>
													{t.adminPosts.toLowerCase()}
												</th>
												<th className={styles.admin__th}>
													Role
												</th>
												<th className={styles.admin__th}>
													Status
												</th>
												<th className={styles.admin__th}></th>
											</tr>
										</thead>
										<tbody>
											{users.map(user => (
												<tr key={user.id} className={styles.admin__tr}>
													<td className={styles.admin__td}>
														<div className={styles.admin__user_cell}>
															<div
																className={styles.admin__avatar}
																style={{
																	backgroundImage: user.avatar
																		? `url(${user.avatar})`
																		: undefined
																}}
															/>
															<div>
																<div className={styles.admin__username}>
																	{user.username}
																</div>
																<div className={styles.admin__email}>
																	{user.email}
																</div>
															</div>
														</div>
													</td>
													<td className={styles.admin__td}>
														{user._count.posts}
													</td>
													<td className={styles.admin__td}>
														<span
															className={`${styles.admin__badge} ${
																user.role === "ADMIN"
																	? styles.admin__badge_admin
																	: styles.admin__badge_user
															}`}
														>
															{user.role}
														</span>
													</td>
													<td className={styles.admin__td}>
														<span
															className={`${styles.admin__badge} ${
																user.isBlocked
																	? styles.admin__badge_blocked
																	: styles.admin__badge_active
															}`}
														>
															{user.isBlocked ? t.blocked : t.active}
														</span>
													</td>
													<td className={styles.admin__td}>
														{user.role !== "ADMIN" && (
															<button
																className={`${styles.admin__btn} ${
																	user.isBlocked
																		? styles.admin__btn_unblock
																		: styles.admin__btn_block
																}`}
																onClick={() => handleBlock(user)}
															>
																{user.isBlocked ? t.unblock : t.block}
															</button>
														)}
													</td>
												</tr>
											))}
										</tbody>
									</table>
								)}
							</div>
						)}

						{!loading && tab === "posts" && (
							<div className={styles.admin__block}>
								{posts.length === 0 ? (
									<p className={styles.admin__empty}>{t.noComments}</p>
								) : (
									<table className={styles.admin__table}>
										<thead>
											<tr>
												<th className={styles.admin__th}>ID</th>
												<th className={styles.admin__th}>
													{t.postText}
												</th>
												<th className={styles.admin__th}>
													{t.adminUsers.toLowerCase()}
												</th>
												<th className={styles.admin__th}>
													{t.imageUrl.toLowerCase()}
												</th>
												<th className={styles.admin__th}></th>
											</tr>
										</thead>
										<tbody>
											{posts.map(post => (
												<tr key={post.id} className={styles.admin__tr}>
													<td className={styles.admin__td}>
														<span className={styles.admin__muted}>
															#{post.id}
														</span>
													</td>
													<td className={styles.admin__td}>
														<div className={styles.admin__content_preview}>
															{post.content}
														</div>
													</td>
													<td className={styles.admin__td}>
														{post.user.username}
													</td>
													<td className={styles.admin__td}>
														<span className={styles.admin__muted}>
															{formatDate(post.createdAt)}
														</span>
													</td>
													<td className={styles.admin__td}>
														<button
															className={`${styles.admin__btn} ${styles.admin__btn_delete}`}
															onClick={() => handleDeletePost(post)}
														>
															{t.deleteAction}
														</button>
													</td>
												</tr>
											))}
										</tbody>
									</table>
								)}
							</div>
						)}

						{!loading && tab === "comments" && (
							<div className={styles.admin__block}>
								{comments.length === 0 ? (
									<p className={styles.admin__empty}>{t.noComments}</p>
								) : (
									<table className={styles.admin__table}>
										<thead>
											<tr>
												<th className={styles.admin__th}>ID</th>
												<th className={styles.admin__th}>
													{t.adminComments}
												</th>
												<th className={styles.admin__th}>
													{t.adminUsers.toLowerCase()}
												</th>
												<th className={styles.admin__th}>Post</th>
												<th className={styles.admin__th}></th>
											</tr>
										</thead>
										<tbody>
											{comments.map(comment => (
												<tr key={comment.id} className={styles.admin__tr}>
													<td className={styles.admin__td}>
														<span className={styles.admin__muted}>
															#{comment.id}
														</span>
													</td>
													<td className={styles.admin__td}>
														<div className={styles.admin__content_preview}>
															{comment.content}
														</div>
													</td>
													<td className={styles.admin__td}>
														{comment.user.username}
													</td>
													<td className={styles.admin__td}>
														<span className={styles.admin__muted}>
															#{comment.post.id}
														</span>
													</td>
													<td className={styles.admin__td}>
														<button
															className={`${styles.admin__btn} ${styles.admin__btn_delete}`}
															onClick={() => handleDeleteComment(comment)}
														>
															{t.deleteAction}
														</button>
													</td>
												</tr>
											))}
										</tbody>
									</table>
								)}
							</div>
						)}
					</>
				)}
			</div>
			<Footer />
		</>
	);
}
