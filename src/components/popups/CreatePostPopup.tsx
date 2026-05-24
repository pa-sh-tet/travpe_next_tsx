import styles from "@/styles/Popup.module.scss";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "@/utils/i18n";
import PopupWithForm from "./PopupWithForm";
import { createPost, fetchAllUserPosts } from "@/redux/actions/postActions";
import { useEffect, useState } from "react";
import { AppDispatch, RootState } from "@/redux/store";
import { closeCreatePostPopup } from "@/redux/slices/popupSlice";
import { IPost } from "@/interfaces/Post";
import { isValidUrl } from "@/utils/functions";
import { IUser } from "@/interfaces/User";
import LocationInput from "../LocationInput";

function CreatePostPopup() {
	const dispatch = useDispatch<AppDispatch>();
	const t = useTranslation();
	const [link, setLink] = useState<string>("");
	const [content, setContent] = useState<string>("");
	const [location, setLocation] = useState<string>("");
	const [latitude, setLatitude] = useState<string>("");
	const [longitude, setLongitude] = useState<string>("");

	const [linkError, setLinkError] = useState<string>("");
	const [contentError, setContentError] = useState<string>("");
	const [locationError, setLocationError] = useState<string>("");

	const { user }: { user: IUser | null } = useSelector(
		(state: RootState) => state.user
	);

	const { isCreatePostPopupOpen }: { isCreatePostPopupOpen: boolean } =
		useSelector((state: RootState) => state.popup);

	const { status }: { status: string } = useSelector(
		(state: RootState) => state.posts
	);

	function handleContentChange(e: React.ChangeEvent<HTMLInputElement>) {
		setContent(e.target.value);
	}

	function handleLinkChange(e: React.ChangeEvent<HTMLInputElement>) {
		setLink(e.target.value);
	}

	function resetForm() {
		setContent("");
		setLink("");
		setLocation("");
	}

	useEffect(() => {
		resetForm();
	}, [isCreatePostPopupOpen]);

	// Обработка выбора локации
	const handleLocationSelect = (place: {
		fullName: string;
		coordinates: [number, number];
	}) => {
		setLocation(place.fullName);
		setLatitude(String(place.coordinates[0]));
		setLongitude(String(place.coordinates[1]));
	};

	const handleCreatePost = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		let isValid = true;

		setContentError("");
		setLinkError("");
		setLocationError("");

		if (!content) {
			setContentError("Добавьте текст поста");
			isValid = false;
		}

		if (!link) {
			setLinkError("Добавьте ссылку на изображение");
			isValid = false;
		} else if (!isValidUrl(link)) {
			setLinkError("Укажите корректную ссылку");
			isValid = false;
		} else if (link.length < 4) {
			setLinkError("Ссылка должна быть не короче 4 символов");
			isValid = false;
		}

		if (!location) {
			setLocationError("Выберите место");
			isValid = false;
		}

		if (!user || !user.id || !isValid) return;

		const newPost: Partial<IPost> = {
			userId: user.id,
			content,
			image: link,
			location,
			latitude: parseFloat(latitude),
			longitude: parseFloat(longitude)
		};

		await dispatch(createPost(newPost));
		dispatch(closeCreatePostPopup());
		dispatch(fetchAllUserPosts(user.id));
	};

	return (
		<PopupWithForm
			title={t.newPost}
			name="post"
			status={status}
			buttonText={t.publish}
			isOpen={isCreatePostPopupOpen}
			onSubmit={handleCreatePost}
			onClose={() => dispatch(closeCreatePostPopup())}
		>
			<div className={styles.popup__item}>
				<input
					className={styles.popup__input}
					placeholder={t.postText}
					id="place-input"
					name="name"
					type="text"
					value={content}
					onChange={handleContentChange}
				/>
				{contentError && (
					<span className={styles.popup__error}>{contentError}</span>
				)}
			</div>
			<div className={styles.popup__item}>
				<input
					className={styles.popup__input}
					placeholder={t.imageUrl}
					id="link-input"
					name="link"
					type="url"
					required
					value={link}
					onChange={handleLinkChange}
				/>
				{linkError && <span className={styles.popup__error}>{linkError}</span>}
			</div>
			<div
				className={`${styles["popup__item-location"]} ${styles.popup__item}`}
			>
				<LocationInput value={location} onSelect={handleLocationSelect} />
				{locationError && (
					<span className={styles.popup__error}>{locationError}</span>
				)}
			</div>
		</PopupWithForm>
	);
}

export default CreatePostPopup;
