import { Router } from 'express';
import {
  getOrders,
  getOrder,
  createOrder,
  updateOrderStatus,
  deleteOrder,
} from '../controllers/order.controller.js';
import auth from '../middleware/auth.js';
import authorize from '../middleware/authorize.js';
import validate from '../middleware/validate.js';
import { createOrderSchema, updateOrderStatusSchema } from '../validators/order.validator.js';
import { ROLES } from '../utils/constants.js';

const router = Router();

router.use(auth);

router.get('/', getOrders);
router.get('/:id', getOrder);
router.post('/', validate(createOrderSchema), createOrder);
router.patch('/:id/status', validate(updateOrderStatusSchema), updateOrderStatus);
router.delete('/:id', authorize(ROLES.ADMIN, ROLES.SUPER_ADMIN), deleteOrder);

export default router;
