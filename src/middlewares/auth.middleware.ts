import {type Request, type Response, type NextFunction } from 'express';
/**
 * Независимое промежуточное ПО (Middleware) для проверки авторизации пользователя.
 * Извлекает идентификатор сессии из куки `sessionId`. При его отсутствии прерывает 
 * выполнение запроса с кодом 401. При успешной проверке сохраняет ID пользователя 
 * в объект запроса (`req.userId`) для использования в последующих контроллерах.
 * * @function requireAuth
 * @param {Request} req - Объект запроса Express (расширен интерфейсом `userId`).
 * @param {Response} res - Объект ответа Express.
 * @param {NextFunction} next - Функция обратного вызова для передачи управления следующему обработчику.
 * @returns {void}
 */
export let requireAuth = (req: Request, res: Response, next: NextFunction) => {
    let sessionCookie = req.cookies.sessionId;

    if (!sessionCookie) {

        res.status(401).json({ message: "Не авторизован! Расстрел и бан на месте >:)." });
        return;
    }

    req.userId = sessionCookie; 
    next();
};

declare module 'express-serve-static-core' {
    interface Request {
        userId?: string;
    }
}