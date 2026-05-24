import { Router } from 'express';
import { getStats, getRevenueChart, getPopularDishes, getRecentOrders } from '../controllers/dashboard.controller.js';
import auth from '../middleware/auth.js';

const router = Router();

router.use(auth);

router.get('/stats', getStats);
router.get('/revenue', getRevenueChart);
router.get('/popular-dishes', getPopularDishes);
router.get('/recent-orders', getRecentOrders);

export default router;
