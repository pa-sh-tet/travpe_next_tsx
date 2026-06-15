// Глобальная настройка тестового окружения

// --- Полифилы web-API, которых нет в jsdom, но которые нужны MSW v2 ---
// fetch / Request / Response / Headers уже доступны в окружении (из Node),
// а вот стримы, кодеки и каналы сообщений в jsdom отсутствуют.
import { TextEncoder, TextDecoder } from "util";
import {
	ReadableStream,
	TransformStream,
	WritableStream
} from "node:stream/web";
import {
	BroadcastChannel,
	MessageChannel,
	MessagePort
} from "node:worker_threads";

Object.assign(global, {
	TextEncoder,
	TextDecoder,
	ReadableStream,
	TransformStream,
	WritableStream,
	BroadcastChannel,
	MessageChannel,
	MessagePort
});

// undici даёт спецификационно-совместимые fetch/Request/Response, которые нужны MSW.
// Грузим его ПОСЛЕ присваивания кодеков и каналов сообщений (он их использует при инициализации).
// eslint-disable-next-line @typescript-eslint/no-require-imports
const undici = require("undici");
Object.assign(global, {
	fetch: undici.fetch,
	Headers: undici.Headers,
	Request: undici.Request,
	Response: undici.Response,
	FormData: undici.FormData
});

// Дополнительные матчеры RTL (toBeInTheDocument, toHaveValue и т.п.)
import "@testing-library/jest-dom";

// Базовый URL бэкенда для формирования адресов API в тестах
process.env.NEXT_PUBLIC_URL = "http://localhost:5000";
