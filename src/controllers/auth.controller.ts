import { type Request, type Response } from 'express';
import {  readDB,  writeDB } from '../utils/fileDB';
import { type User } from '../models/types';
/**
 * Независимый обработчик запроса (контроллер) для регистрации нового пользователя.
 * Проверяет уникальность логина, генерирует ID, сохраняет данные в базу данных 'users.json'
 * и устанавливает идентификатор сессии в httpOnly cookies.
 * * @async
 * @function register
 * @param {Request} req - Объект запроса Express. Ожидает в `req.body`: login, name, password, email, phone.
 * @param {Response} res - Объект ответа Express для отправки статуса и JSON-данных.
 * @returns {Promise<void>}
 */
export let register = async (req: Request, res: Response) => {
    let { login, name, password, email, phone } = req.body;
    let users = await readDB<User>('users.json');

    if (users.find(u => u.login === login)) {
        res.status(400).json({ message: "Пользователь с таким логином уже существует" });
        return;
    }

    const newUser: User = {
    id: Date.now().toString(),
    login, name, password, email, phone
    };

    users.push(newUser);
    await writeDB('users.json', users);

    res.cookie('sessionId', newUser.id, {
        httpOnly: true,
        maxAge: 10 * 60 * 1000 
    });

    res.status(201).json({ message: "Успешная регистрация", user: { id: newUser.id, login: newUser.login } });
};
/**
 * Независимый обработчик запроса (контроллер) для аутентификации (входа) пользователя.
 * Проверяет корректность пары логин/пароль по базе данных и генерирует сессионную куку при успехе.
 * * @async
 * @function login
 * @param {Request} req - Объект запроса Express. Ожидает в `req.body`: login, password.
 * @param {Response} res - Объект ответа Express.
 * @returns {Promise<void>}
 */
export let login = async (req: Request, res: Response) => {
    let { login, password } = req.body;
    let users = await readDB<User>('users.json');

    let user = users.find(u => u.login === login && u.password === password);

    if (!user) {
        res.status(401).json({ message: "Неверный логин или пароль" });
        return;
    }

    res.cookie('sessionId', user.id, {
        httpOnly: true,
        maxAge: 10 * 60 * 1000
    });

    res.json({ message: "Вход выполнен" });
};