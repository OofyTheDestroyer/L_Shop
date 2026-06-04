import { type Request, type Response } from 'express';
import { readDB } from '../utils/fileDB';
import {type Product } from '../models/types';
/**
 * Независимый обработчик запроса (контроллер) для получения списка товаров.
 * Извлекает данные из 'products.json' и производит независимую фильтрацию (по подстроке поиска, 
 * категории, наличию на складе) и сортировку (по возрастанию/убыванию цены) на основе query-параметров.
 * * @async
 * @function getProducts
 * @param {Request} req - Объект запроса Express. Может принимать `req.query`: search, sortByPrice, category, available.
 * @param {Response} res - Объект ответа Express. Отдает отфильтрованный и отсортированный массив продуктов.
 * @returns {Promise<void>}
 */
export let getProducts = async (req: Request, res: Response) => {
    let products = await readDB<Product>('products.json');
    let { search, sortByPrice, category, available } = req.query;

    if (search) {
        let s = (search as string).toLowerCase();
        products = products.filter(p => 
            p.title.toLowerCase().includes(s) || 
            p.description.toLowerCase().includes(s)
        );
    }

    if (category) {
        products = products.filter(p => p.categories.includes(category as string));
    }
    if (available === 'true') {
        products = products.filter(p => p.isAvailable);
    }
    if (sortByPrice === 'asc') products.sort((a, b) => a.price - b.price);
    if (sortByPrice === 'desc') products.sort((a, b) => b.price - a.price);

    res.json(products);
};