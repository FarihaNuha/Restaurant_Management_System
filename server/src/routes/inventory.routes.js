import { Router } from 'express';
import {
  getInventoryItems,
  getInventoryItem,
  createInventoryItem,
  updateInventoryItem,
  deleteInventoryItem,
  getInventoryCategories,
} from '../controllers/inventory.controller.js';
import auth from '../middleware/auth.js';
import authorize from '../middleware/authorize.js';
import validate from '../middleware/validate.js';
import { createInventorySchema, updateInventorySchema } from '../validators/inventory.validator.js';
import { ROLES } from '../utils/constants.js';

const router = Router();

router.use(auth);

router.get('/', getInventoryItems);
router.get('/categories', getInventoryCategories);
router.get('/:id', getInventoryItem);
router.post('/', authorize(ROLES.ADMIN, ROLES.MANAGER, ROLES.SUPER_ADMIN), validate(createInventorySchema), createInventoryItem);
router.put('/:id', authorize(ROLES.ADMIN, ROLES.MANAGER, ROLES.SUPER_ADMIN), validate(updateInventorySchema), updateInventoryItem);
router.delete('/:id', authorize(ROLES.ADMIN, ROLES.SUPER_ADMIN), deleteInventoryItem);

export default router;
