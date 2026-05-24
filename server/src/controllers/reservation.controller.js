import asyncHandler from '../utils/asyncHandler.js';
import ApiResponse from '../utils/ApiResponse.js';
import ApiError from '../utils/ApiError.js';
import Reservation from '../models/Reservation.js';
import { calculatePagination, getPaginationMeta } from '../utils/helpers.js';

export const getReservations = asyncHandler(async (req, res) => {
  const restaurantId = req.user.restaurant;
  const { page, limit, skip } = calculatePagination(req.query.page, req.query.limit);
  const { status, date } = req.query;

  const filter = { restaurant: restaurantId };
  if (status) filter.status = status;
  if (date) {
    const start = new Date(date);
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(end.getDate() + 1);
    filter.date = { $gte: start, $lt: end };
  }

  const [reservations, total] = await Promise.all([
    Reservation.find(filter)
      .sort({ date: 1, time: 1 })
      .skip(skip)
      .limit(limit)
      .populate('table', 'number section')
      .populate('assignedStaff', 'name'),
    Reservation.countDocuments(filter),
  ]);

  ApiResponse.success({
    reservations,
    pagination: getPaginationMeta(total, page, limit),
  }, 'Reservations retrieved').send(res);
});

export const getReservation = asyncHandler(async (req, res) => {
  const reservation = await Reservation.findOne({ _id: req.params.id, restaurant: req.user.restaurant })
    .populate('table', 'number section capacity')
    .populate('assignedStaff', 'name');
  if (!reservation) throw ApiError.notFound('Reservation not found');
  ApiResponse.success(reservation, 'Reservation retrieved').send(res);
});

export const createReservation = asyncHandler(async (req, res) => {
  const reservation = await Reservation.create({ ...req.body, restaurant: req.user.restaurant });
  const populated = await Reservation.findById(reservation._id)
    .populate('table', 'number section')
    .populate('assignedStaff', 'name');
  ApiResponse.created(populated, 'Reservation created').send(res);
});

export const updateReservation = asyncHandler(async (req, res) => {
  const reservation = await Reservation.findOneAndUpdate(
    { _id: req.params.id, restaurant: req.user.restaurant },
    req.body,
    { new: true, runValidators: true }
  ).populate('table', 'number section').populate('assignedStaff', 'name');
  if (!reservation) throw ApiError.notFound('Reservation not found');
  ApiResponse.success(reservation, 'Reservation updated').send(res);
});

export const deleteReservation = asyncHandler(async (req, res) => {
  const reservation = await Reservation.findOneAndDelete({ _id: req.params.id, restaurant: req.user.restaurant });
  if (!reservation) throw ApiError.notFound('Reservation not found');
  ApiResponse.success(null, 'Reservation deleted').send(res);
});
