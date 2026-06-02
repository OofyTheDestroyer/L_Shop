import { type Request, type Response } from 'express';
import { readDB } from '../utils/fileDB';
import {type Product } from '../models/types';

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