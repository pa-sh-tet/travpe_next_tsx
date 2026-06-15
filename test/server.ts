import { setupServer } from "msw/node";

// MSW-сервер для перехвата HTTP-запросов в интеграционных тестах.
// Обработчики (handlers) задаются в каждом тесте через server.use(...),
// что позволяет имитировать как успешные, так и ошибочные ответы бэкенда.
export const server = setupServer();

export const API = "http://localhost:5000/api";
