import { closeGetToLoginPopup } from "@/redux/slices/popupSlice";
import PopupWithForm from "./PopupWithForm";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "@/utils/i18n";
import { AppDispatch, RootState } from "@/redux/store";
import { useRouter } from "next/navigation";

function GetToLoginPopup() {
	const dispatch = useDispatch<AppDispatch>();
	const t = useTranslation();

	const { isGetToLoginPopupOpen }: { isGetToLoginPopupOpen: boolean } =
		useSelector((state: RootState) => state.popup);

	const router = useRouter();

	const handleGetToLogin = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		router.push("/login");

		dispatch(closeGetToLoginPopup());
	};

	return (
		<PopupWithForm
			name="getToLogin"
			title={t.notLoggedIn}
			status={"succeded"}
			buttonText={t.loginAction}
			isOpen={isGetToLoginPopupOpen}
			onSubmit={handleGetToLogin}
			onClose={() => dispatch(closeGetToLoginPopup())}
		>
			<p>{t.authRequired}</p>
		</PopupWithForm>
	);
}

export default GetToLoginPopup;
