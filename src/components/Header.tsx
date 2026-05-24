"use client";

import Link from "next/link";
import styles from "@/styles/Header.module.scss";
import { usePathname } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store";
import { logoutUser } from "@/redux/slices/authSlice";
import Menu from "./Menu";
import { openMenuPopup } from "@/redux/slices/popupSlice";
import { useTranslation } from "@/utils/i18n";

function Header() {
	const pathname = usePathname();
	const { userToken }: { userToken: string | null } = useSelector(
		(state: RootState) => state.auth
	);
	const currentUser = useSelector((state: RootState) => state.user.user);
	const dispatch = useDispatch();
	const t = useTranslation();

	return (
		<header className={styles.header}>
			<div className={styles.header__container}>
				<Link href="/" className={styles.header__logo}>
					<div className={styles["header__logo-icon"]}></div>
					<div className={styles["header__logo-text"]}>TravPe</div>
				</Link>
				{userToken ? (
					<div className={styles.header__links}>
						<Link
							href="/"
							className={`${styles.header__link} ${
								pathname === "/" ? styles.header__link_active : ""
							}`}
						>
							<div
								className={`${styles["header__link-icon"]} ${styles.home_icon} ${
									pathname === "/" ? styles.home_icon_active : ""
								}`}
							/>
							{t.home}
						</Link>
						<Link
							href="/profile"
							className={`${styles.header__link} ${
								pathname === "/profile" ? styles.header__link_active : ""
							}`}
						>
							<div
								className={`${styles["header__link-icon"]} ${styles.profile_icon} ${
									pathname === "/profile" ? styles.profile_icon_active : ""
								}`}
							/>
							{t.profile}
						</Link>
						{currentUser?.role === "ADMIN" && (
							<Link
								href="/admin"
								className={`${styles.header__link} ${
									pathname === "/admin" ? styles.header__link_active : ""
								}`}
							>
								<div
									className={`${styles["header__link-icon"]} ${styles.admin_icon} ${
										pathname === "/admin" ? styles.admin_icon_active : ""
									}`}
								/>
								{t.admin}
							</Link>
						)}
						<Link
							href="/settings"
							className={`${styles.header__link} ${
								pathname === "/settings" ? styles.header__link_active : ""
							}`}
						>
							<div
								className={`${styles["header__link-icon"]} ${styles.settings_icon} ${
									pathname === "/settings" ? styles.settings_icon_active : ""
								}`}
							/>
							{t.settings}
						</Link>
						<Link
							href="/login"
							className={`${styles.header__link} ${
								pathname === "/login" ? styles.header__link_active : ""
							}`}
							onClick={() => dispatch(logoutUser())}
						>
							<div
								className={`${styles["header__link-icon"]} ${styles.logout_icon} ${
									pathname === "/login" ? styles.header__link_active : ""
								}`}
							/>
							{t.logout}
						</Link>
						<button
							className={styles.header__burger}
							onClick={() => dispatch(openMenuPopup())}
						></button>
					</div>
				) : (
					<div className={styles.header__links}>
						<Link
							href="/settings"
							className={`${styles.header__link} ${
								pathname === "/settings" ? styles.header__link_active : ""
							}`}
						>
							<div
								className={`${styles["header__link-icon"]} ${styles.settings_icon} ${
									pathname === "/settings" ? styles.settings_icon_active : ""
								}`}
							/>
							{t.settings}
						</Link>
						<Link
							href="/login"
							className={`${styles.header__link} ${styles.header__link_menu} ${
								pathname === "/login" ? styles.header__link_active : ""
							}`}
						>
							<div
								className={`${styles["header__link-icon"]} ${styles.login_icon} ${
									pathname === "/login" ? styles.header__link_active : ""
								}`}
							/>
							{t.login}
						</Link>
					</div>
				)}
			</div>
			<Menu />
		</header>
	);
}

export default Header;
