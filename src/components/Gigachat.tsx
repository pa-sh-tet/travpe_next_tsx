import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/redux/store";
import { fetchPersonalizedGigaPlace } from "@/redux/actions/gptAction";
import { resetPlace } from "@/redux/slices/gptSlice";
import styles from "@/styles/Gpt.module.scss";
import { useTranslation } from "@/utils/i18n";

export const GigaChatButton = () => {
	const dispatch = useDispatch<AppDispatch>();
	const { place, loading, error } = useSelector(
		(state: RootState) => state.gpt
	);
	const userToken = useSelector((state: RootState) => state.auth.userToken);
	const userPosts = useSelector((state: RootState) => state.posts.userPosts);

	const t = useTranslation();
	const language = useSelector((state: RootState) => state.settings.language);

	if (!userToken) return null;

	const visitedLocations = [
		...new Set(userPosts.map(p => p.location).filter(Boolean))
	] as string[];

	const handleClick = () => {
		dispatch(fetchPersonalizedGigaPlace({ locations: visitedLocations, language }));
	};

	const handleReset = () => {
		dispatch(resetPlace());
	};

	return (
		<div className={styles.gpt}>
			<button
				onClick={handleClick}
				className={styles.gpt__button}
				disabled={loading}
			>
				{loading ? t.loading : t.whereToGo}
			</button>

			{place && (
				<div className={styles.gpt__result}>
					<h3>{t.recommendation}</h3>
					<p>{place}</p>
					<button onClick={handleReset} className={styles.gpt__result__reset}>
						{t.clear}
					</button>
				</div>
			)}

			{error && <div className={styles.gpt__error}>{error}</div>}
		</div>
	);
};
