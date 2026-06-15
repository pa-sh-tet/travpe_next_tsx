import { isValidUrl } from "./functions";

// Модульное тестирование чистой функции-валидатора ссылок.
// Функция используется при проверке ссылки на аватар в форме регистрации.
describe("isValidUrl", () => {
	describe("корректные ссылки", () => {
		it.each([
			"http://example.com",
			"https://example.com",
			"https://travpe.ru/profile/1",
			"https://example.com/avatar.png?size=200",
			"https://sub.domain.example.com",
			"ftp://files.example.com/img.jpg"
		])("возвращает true для %s", url => {
			expect(isValidUrl(url)).toBe(true);
		});
	});

	describe("некорректные ссылки", () => {
		it.each([
			"",
			"example.com",
			"просто текст",
			"avatar.png",
			"//example.com",
			"http//example.com"
		])("возвращает false для %s", url => {
			expect(isValidUrl(url)).toBe(false);
		});
	});
});
