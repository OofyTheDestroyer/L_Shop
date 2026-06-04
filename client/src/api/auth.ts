import type { RegisterFormData } from '../types';
/**
 * Отправляет асинхронный запрос на регистрацию нового пользователя.
 * * @async
 * @function register
 * @param {RegisterFormData & { phone?: string }} data - Объект с данными формы регистрации, включая опциональный номер телефона.
 * @returns {Promise<void>} Промис, который успешно разрешается при успешной регистрации.
 * @throws {Error} Выбрасывает ошибку с текстовым сообщением от сервера (или текстом по умолчанию), если запрос завершился неудачно.
 */
export let register = async (data: RegisterFormData & { phone?: string }): Promise<void> => {
  let res = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(data)
  });
  let body = await res.json();
  if (!res.ok) throw new Error(body.message ?? 'Ошибка регистрации');
};
/**
 * Выполняет аутентификацию (вход) пользователя в систему по логину и паролю.
 * * @async
 * @function loginUser
 * @param {string} login - Уникальное имя пользователя или его email.
 * @param {string} password - Пароль пользователя.
 * @returns {Promise<void>} Промис, который успешно разрешается при успешной авторизации.
 * @throws {Error} Выбрасывает ошибку с сообщением сервера, если логин/пароль неверны или сервер недоступен.
 */
export let loginUser = async (login: string, password: string): Promise<void> => {
  let res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ login, password })
  });
  let body = await res.json();
  if (!res.ok) throw new Error(body.message ?? 'Неверный логин или пароль');
};
/**
 * Выполняет выход (деаутентификацию) текущего пользователя из системы.
 * Очищает сессию на стороне сервера.
 * * @async
 * @function logoutUser
 * @returns {Promise<void>} Промис, который разрешается после успешного выполнения запроса.
 */
export let logoutUser = async (): Promise<void> => {
  await fetch('/api/auth/logout', {
    method: 'POST',
    credentials: 'include'
  });
};