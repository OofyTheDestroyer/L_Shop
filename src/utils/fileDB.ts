import fs from 'fs/promises';
import path from 'path';

let basePath = path.join(__dirname, '../../database');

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