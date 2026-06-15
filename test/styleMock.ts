// Заглушка для импортов *.module.scss в тестах:
// возвращает имя класса как есть, чтобы компоненты рендерились без сборки стилей.
const handler = {
	get: (_target: Record<string, string>, prop: string) => prop
};

export default new Proxy({}, handler);
