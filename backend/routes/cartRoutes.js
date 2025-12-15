import { Router } from 'express';
import { addItem, clearCart, getCart, removeItem } from '../controllers/cartController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);
router.route('/').get(getCart).post(addItem).delete(clearCart);
router.route('/:productId').delete(removeItem);

export default router;
