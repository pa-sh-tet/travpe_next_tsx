import { closeDeletePostPopup } from "@/redux/slices/popupSlice";
import PopupWithForm from "./PopupWithForm";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "@/utils/i18n";
import { AppDispatch, RootState } from "@/redux/store";
import { deletePost } from "@/redux/actions/postActions";

function DeletePostPopup() {
	const dispatch = useDispatch<AppDispatch>();
	const t = useTranslation();

	const {
		isDeletePostPopupOpen,
		postIdToDelete
	}: { isDeletePostPopupOpen: boolean; postIdToDelete: number | null } =
		useSelector((state: RootState) => state.popup);

	const { status }: { status: string } = useSelector(
		(state: RootState) => state.posts
	);

	const handleDeletePost = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		if (postIdToDelete !== null) {
			await dispatch(deletePost(postIdToDelete));
		}
		dispatch(closeDeletePostPopup());
	};

	return (
		<PopupWithForm
			name="deletePost"
			title={t.deletePost}
			status={status}
			buttonText={t.deleteAction}
			isOpen={isDeletePostPopupOpen}
			onSubmit={handleDeletePost}
			onClose={() => dispatch(closeDeletePostPopup())}
		>
			<p>{t.confirmDeletePost}</p>
		</PopupWithForm>
	);
}

export default DeletePostPopup;
