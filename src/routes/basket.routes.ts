import { Router } from 'express';
import { BasketController } from '../controllers/basket.controller';
import { requireAuth } from '../middlewares/auth.middleware';

let router = Router();
router.use(requireAuth); 

router.get('/', BasketController.getBasket);
router.post('/change', BasketController.changeCount);
router.delete('/remove', BasketController.deleteProduct);

export default router;