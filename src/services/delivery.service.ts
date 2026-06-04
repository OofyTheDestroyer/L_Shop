import { readDB, writeDB } from '../utils/fileDB';
import { type Delivery } from '../models/types';
import { BasketService } from './basket.service';

let DELIVERY_FILE = 'delivery.json';

export class DeliveryService {
    /**
     * Статический метод для регистрации новой заявки на доставку товара.
     * Создает запись со статусом 'Processing' в файле 'delivery.json' и инициирует 
     * очистку корзины пользователя через BasketService.
     * * @async
     * @method createDelivery
     * @memberof DeliveryService
     * @param {string} userId - Идентификатор заказчика.
     * @param {string} address - Физический адрес доставки.
     * @param {string} phone - Контактный номер телефона.
     * @param {string} email - Контактный адрес электронной почты.
     * @returns {Promise<Delivery>} Объект созданной доставки.
     */
    public static async createDelivery(
        userId: string,
        address: string,
        phone: string,
        email: string
    ): Promise<Delivery> {
        let deliveries = await readDB<Delivery>(DELIVERY_FILE);

        let newDelivery: Delivery = {
            id: Date.now().toString(),
            userId,
            address,
            phone,
            email,
            status: 'Processing'
        };

        deliveries.push(newDelivery);
        await writeDB(DELIVERY_FILE, deliveries);

        await BasketService.clearBasket(userId); // очищает корзину после оформления

        return newDelivery;
    }
}