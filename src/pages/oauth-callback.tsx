"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import { setUserToken } from "@/redux/slices/authSlice";
import { fetchUserInfo } from "@/redux/actions/userActions";
import { useTranslation } from "@/utils/i18n";

export default function OAuthCallback() {
	const router = useRouter();
	const dispatch = useDispatch<AppDispatch>();
	const t = useTranslation();

	useEffect(() => {
		const params = new URLSearchParams(window.location.search);
		const token = params.get("token");
		const error = params.get("error");

		if (error || !token) {
			router.push("/login");
			return;
		}

		localStorage.setItem("userToken", token);
		dispatch(setUserToken(token));
		dispatch(fetchUserInfo());
		router.push("/");
	}, [dispatch, router]);

	return (
		<div
			style={{
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				height: "100vh",
				fontSize: "16px",
				color: "var(--color-text-secondary)"
			}}
		>
			{t.signingIn}
		</div>
	);
}
