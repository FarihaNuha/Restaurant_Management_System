import { Router } from 'express';
import {
  getReservations,
  getReservation,
  createReservation,
  updateReservation,
  deleteReservation,
} from '../controllers/reservation.controller.js';
import auth from '../middleware/auth.js';
import authorize from '../middleware/authorize.js';
import validate from '../middleware/validate.js';
import { createReservationSchema, updateReservationSchema } from '../validators/reservation.validator.js';
import { ROLES } from '../utils/constants.js';

const router = Router();

router.use(auth);

router.get('/', getReservations);
router.get('/:id', getReservation);
router.post('/', validate(createReservationSchema), createReservation);
router.put('/:id', authorize(ROLES.ADMIN, ROLES.MANAGER, ROLES.SUPER_ADMIN), validate(updateReservationSchema), updateReservation);
router.delete('/:id', authorize(ROLES.ADMIN, ROLES.SUPER_ADMIN), deleteReservation);

export default router;
