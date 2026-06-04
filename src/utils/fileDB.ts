import fs from 'fs/promises';
import path from 'path';

let basePath = path.join(__dirname, '../../database');
/**
 * Асинхронная утилитарная функция для чтения данных из JSON-файла базы данных.
 * В случае отсутствия файла или ошибки парсинга возвращает пустой массив.
 * * @async
 * @function readDB
 * @template T - Тип объектов, хранящихся в массиве базы данных.
 * @param {string} filename - Имя целевого JSON-файла (например, 'users.json').
 * @returns {Promise<T[]>} Промис, разрешающийся массивом типизированных данных.
 */
export let readDB = async <T>(filename: string): Promise<T[]> => {
    try {
        let data = await fs.readFile(path.join(basePath, filename), 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

export let writeDB = async <T>(filename: string, data: T[]): Promise<void> => {
    await fs.writeFile(path.join(basePath, filename), JSON.stringify(data, null, 2));
};