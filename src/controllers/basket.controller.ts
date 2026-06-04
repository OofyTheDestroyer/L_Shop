import { type Request, type Response } from 'express';
import { BasketService } from '../services/basket.service';

export class BasketController {
    /**
     * Статический метод-контроллер для получения содержимого корзины текущего пользователя.
     * * @async
     * @method getBasket
     * @memberof BasketController
     * @param {Request} req - Объект запроса Express. Ожидает наличие `req.userId` (добавляется middleware авторизации).
     * @param {Response} res - Объект ответа Express. Возвращает объект корзины со статусом 200.
     * @returns {Promise<void>}
     */
    public static async getBasket(req: Request, res: Response): Promise<void> {
        try {
            let userId = req.userId as string;
            let basket = await BasketService.getBasketByUserId(userId);
            res.status(200).json(basket);
        } catch {
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
/**
     * Статический метод-контроллер для изменения количества конкретного товара в корзине.
     * * @async
     * @method changeCount
     * @memberof BasketController
     * @param {Request} req - Объект запроса Express. Ожидает `req.userId` и в `req.body`: { productId: string, delta: number }.
     * @param {Response} res - Объект ответа Express. Возвращает обновленную корзину.
     * @returns {Promise<void>}
     */
    public static async changeCount(req: Request, res: Response): Promise<void> {
        try {
            let userId = req.userId as string;
            let { productId, delta } = req.body as { productId: string; delta: number };
            if (!productId || typeof delta !== 'number') {
                res.status(400).json({ error: 'Invalid payload' });
                return;
            }
            let updatedBasket = await BasketService.modifyProductCount(userId, productId, delta);
            res.status(200).json(updatedBasket);
        } catch {
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
/**
     * Статический метод-контроллер для полного удаления товара из корзины пользователя.
     * * @async
     * @method deleteProduct
     * @memberof BasketController
     * @param {Request} req - Объект запроса Express. Ожидает `req.userId` и query-параметр `req.query.productId`.
     * @param {Response} res - Объект ответа Express. Возвращает обновленную корзину после удаления.
     * @returns {Promise<void>}
     */
    public static async deleteProduct(req: Request, res: Response): Promise<void> {
        try {
            let userId = req.userId as string;
            let productId = req.query.productId as string;
            if (!productId) {
                res.status(400).json({ error: 'Missing productId' });
                return;
            }
            let updatedBasket = await BasketService.removeProduct(userId, productId);
            res.status(200).json(updatedBasket);
        } catch {
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
}