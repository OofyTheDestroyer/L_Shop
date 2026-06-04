import type { IProduct } from '../types';

interface BackendProduct {
  id: string;
  title: string;
  description: string;
  price: number;
  isAvailable: boolean;
  categories: string[];
  images: { preview: string; gallery?: string[] };
  discount?: number;
  weight?: number;
  spicinessLevel?: number;
}
/**
 * Внутренняя утилитарная функция (маппер) для преобразования объекта продукта 
 * из формата бэкенда в формат, используемый на фронтенде.
 * Вычисляет цену с учетом скидки и округляет её до двух знаков после запятой.
 * * @function toIProduct
 * @param {BackendProduct} p - Исходный объект продукта, полученный от API.
 * @returns {IProduct} Преобразованный объект продукта, адаптированный под интерфейс фронтенда.
 */
let toIProduct = (p: BackendProduct): IProduct => ({
  id: p.id,
  title: p.title,
  description: p.description,
  price: p.discount
    ? +(p.price * (1 - p.discount / 100)).toFixed(2)
    : p.price,
  oldPrice: p.discount ? p.price : undefined,
  category: p.categories[0] ?? '',
  inStock: p.isAvailable,
  imageUrl: p.images?.preview,
  weight: p.weight ?? 0,
  spicinessLevel: p.spicinessLevel ?? 0,
});
/**
 * Асинхронно загружает список товаров с сервера с возможностью фильтрации.
 * Автоматически трансформирует элементы полученного массива в формат фронтенда.
 * * @async
 * @function fetchProducts
 * @param {string} [search] - Опциональная поисковая строка для фильтрации товаров по названию/описанию.
 * @param {string} [category] - Опциональный идентификатор категории для фильтрации.
 * @returns {Promise<IProduct[]>} Промис, разрешающийся массивом адаптированных продуктов для фронтенда.
 * @throws {Error} Выбрасывает ошибку, если сервер вернул некорректный статус ответа.
 */
export let fetchProducts = async (search?: string, category?: string): Promise<IProduct[]> => {
  let params = new URLSearchParams();
  if (search) params.set('search', search);
  if (category) params.set('category', category);

  let url = `/api/products${params.toString() ? '?' + params : ''}`;
  let res = await fetch(url);
  if (!res.ok) throw new Error('Ошибка загрузки товаров');
  let data: BackendProduct[] = await res.json();
  return data.map(toIProduct);
};