import { Router } from 'express';
import {
  getStaffList,
  getStaff,
  createStaff,
  updateStaff,
  deleteStaff,
} from '../controllers/staff.controller.js';
import auth from '../middleware/auth.js';
import authorize from '../middleware/authorize.js';
import validate from '../middleware/validate.js';
import { createStaffSchema, updateStaffSchema } from '../validators/staff.validator.js';
import { ROLES } from '../utils/constants.js';

const router = Router();

router.use(auth);

router.get('/', getStaffList);
router.get('/:id', getStaff);
router.post('/', authorize(ROLES.ADMIN, ROLES.MANAGER, ROLES.SUPER_ADMIN), validate(createStaffSchema), createStaff);
router.put('/:id', authorize(ROLES.ADMIN, ROLES.MANAGER, ROLES.SUPER_ADMIN), validate(updateStaffSchema), updateStaff);
router.delete('/:id', authorize(ROLES.ADMIN, ROLES.SUPER_ADMIN), deleteStaff);

export default router;
