import type { IDeliveryState } from '../types';
/**
 * Отправляет асинхронный запрос на создание доставки (оформление заказа).
 * * @async
 * @function createDelivery
 * @param {IDeliveryState} form - Объект, содержащий данные формы доставки (адрес, телефон, email).
 * @returns {Promise<void>} Промис, который успешно разрешается при создании заказа.
 * @throws {Error} Выбрасывает ошибку с сообщением от сервера или текстом по умолчанию, если запрос не удался.
 */
export let createDelivery = async (form: IDeliveryState): Promise<void> => {
  let res = await fetch('/api/delivery', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({
      address: form.address,
      phone: form.phone,
      email: form.email
    })
  });
  let body = await res.json();
  if (!res.ok) throw new Error(body.message ?? 'Ошибка оформления заказа');
};