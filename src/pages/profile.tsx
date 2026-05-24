"use client";

import Header from "@/components/Header";
import styles from "@/styles/Profile.module.scss";
import { useEffect } from "react";
import { useRouter } from "next/router";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/redux/store";
import { fetchUserInfo } from "@/redux/actions/userActions";
import {
	openCreatePostPopup,
	openEditUserPopup
} from "@/redux/slices/popupSlice";
import Post from "@/components/Post";
import { fetchAllUserPosts } from "@/redux/actions/postActions";
import CreatePostPopup from "@/components/popups/CreatePostPopup";
import DeletePostPopup from "@/components/popups/DeletePostPopup";
import PostSkeleton from "@/components/PostSkeleton";
import Skeleton from "react-loading-skeleton";
import EditUserPopup from "@/components/popups/EditUserPopup";
import Footer from "@/components/Footer";
import EditPostPopup from "@/components/popups/EditPostPopup";
import { IUser } from "@/interfaces/User";
import { IPost } from "@/interfaces/Post";
import LocationPopup from "@/components/popups/LocationPopup";
import FullPostPopup from "@/components/popups/FullPostPopup";
import { useTranslation } from "@/utils/i18n";

function Profile() {
	const router = useRouter();
	const dispatch = useDispatch<AppDispatch>();

	const { user, loading }: { user: IUser | null; loading: boolean } =
		useSelector((state: RootState) => state.user);

	const { userPosts, status }: { userPosts: IPost[]; status: string } =
		useSelector((state: RootState) => state.posts);

	const t = useTranslation();

	const visitedLocations = [
		...new Set(userPosts.map(p => p.location).filter(Boolean))
	].slice(0, 5) as string[];

	useEffect(() => {
		const userToken = localStorage.getItem("userToken");
		if (!userToken) {
			router.push("/login");
		} else {
			if (!user) {
				dispatch(fetchUserInfo());
			} else {
				dispatch(fetchAllUserPosts(user.id));
			}
		}
	}, [router, dispatch, user]);

	return (
		<div>
			<div>
				<Header />
				<section className={styles.profile}>
					<div className={`${styles.profile__above} ${styles.profile__block}`}>
						<div className={styles.profile__face}>
							{loading || user === null ? (
								<>
									<Skeleton height={120} width={120} circle={true} />
									<div className={styles.profile__info}>
										<Skeleton height={30} width={200} />
										<Skeleton height={30} width={150} />
									</div>
								</>
							) : (
								<>
									<div
										className={styles.profile__avatar}
										style={{
											backgroundImage: `url(${user !== null && user.avatar})`
										}}
									></div>
									<div className={styles.profile__info}>
										<h2 className={styles.profile__name}>{user.username}</h2>
										<p className={styles.profile__name}>{user.email}</p>
									</div>
									<button
										className={styles.profile__edit}
										onClick={() => dispatch(openEditUserPopup())}
									></button>
								</>
							)}
						</div>
					</div>
					{user !== null && visitedLocations.length > 0 && (
						<div
							className={`${styles.profile__locations} ${styles.profile__block}`}
						>
							<p className={styles["profile__locations-title"]}>
								{t.visitedPlaces}
							</p>
							<ul className={styles["profile__locations-list"]}>
								{visitedLocations.map((loc, i) => (
									<li key={i} className={styles["profile__locations-item"]}>
										<div className={styles["profile__locations-icon"]} />
										<span className={styles["profile__locations-name"]}>
											{loc}
										</span>
									</li>
								))}
							</ul>
						</div>
					)}
					{user !== null && (
						<div className={styles.profile__content}>
							<h2 className={styles["profile__content-title"]}>{t.recentPosts}</h2>
							<ul className={styles["profile__content-list"]}>
								<button
									className={`${styles["profile__content-add-button"]} ${styles.profile__block}`}
									onClick={() => dispatch(openCreatePostPopup())}
								>
									<div
										className={styles["profile__content-add-button-logo"]}
									></div>
									<p className={styles["profile__content-add-button-text"]}>
										{t.addPost}
									</p>
								</button>
								{status === "loading" ? (
									<>
										<PostSkeleton />
										<PostSkeleton />
										<PostSkeleton />
										<PostSkeleton />
										<PostSkeleton />
									</>
								) : (
									<>
										{userPosts.map((post, index) => (
											<Post key={index} post={post} />
										))}
									</>
								)}
							</ul>
						</div>
					)}
				</section>
				<CreatePostPopup />
				<EditPostPopup />
				<DeletePostPopup />
				<EditUserPopup />
				<FullPostPopup />
				<LocationPopup />
			</div>
			<Footer />
		</div>
	);
}

export default Profile;
