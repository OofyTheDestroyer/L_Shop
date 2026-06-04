import { type Request, type Response } from 'express';
import { DeliveryService } from '../services/delivery.service';

export class DeliveryController {
    /**
     * Статический метод-контроллер для создания новой заявки на доставку (оформления заказа).
     * Валидирует обязательные поля формы перед отправкой в слой сервисов.
     * * @async
     * @method create
     * @memberof DeliveryController
     * @param {Request} req - Объект запроса Express. Ожидает `req.userId` и в `req.body`: { address, phone, email }.
     * @param {Response} res - Объект ответа Express. Возвращает созданный объект доставки со статусом 201.
     * @returns {Promise<void>}
     */
    public static async create(req: Request, res: Response): Promise<void> {
        try {
            let userId = req.userId as string;
            let { address, phone, email } = req.body as {
                address: string;
                phone: string;
                email: string;
            };

            if (!address || !phone || !email) {
                res.status(400).json({ error: 'Missing required fields' });
                return;
            }

            let delivery = await DeliveryService.createDelivery(userId, address, phone, email);
            res.status(201).json(delivery);
        } catch {
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
}