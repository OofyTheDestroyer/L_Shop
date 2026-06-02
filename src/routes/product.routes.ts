import { Router } from 'express';
import { getProducts } from '../controllers/product.controller';

let router = Router();

router.get('/', getProducts); 

export default router;