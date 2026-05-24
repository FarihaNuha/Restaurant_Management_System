import { Router } from 'express';
import {
  getMenuItems,
  getMenuItem,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
  getCategories,
} from '../controllers/menu.controller.js';
import auth from '../middleware/auth.js';
import authorize from '../middleware/authorize.js';
import validate from '../middleware/validate.js';
import { createMenuItemSchema, updateMenuItemSchema } from '../validators/menu.validator.js';
import { ROLES } from '../utils/constants.js';

const router = Router();

router.use(auth);

router.get('/', getMenuItems);
router.get('/categories', getCategories);
router.get('/:id', getMenuItem);
router.post('/', authorize(ROLES.ADMIN, ROLES.MANAGER, ROLES.SUPER_ADMIN), validate(createMenuItemSchema), createMenuItem);
router.put('/:id', authorize(ROLES.ADMIN, ROLES.MANAGER, ROLES.SUPER_ADMIN), validate(updateMenuItemSchema), updateMenuItem);
router.delete('/:id', authorize(ROLES.ADMIN, ROLES.SUPER_ADMIN), deleteMenuItem);

export default router;
