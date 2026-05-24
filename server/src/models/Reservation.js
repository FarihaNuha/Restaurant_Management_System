import mongoose from 'mongoose';
import { RESERVATION_STATUS } from '../utils/constants.js';

const reservationSchema = new mongoose.Schema(
  {
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: true,
    },
    table: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Table',
    },
    customer: {
      name: {
        type: String,
        required: [true, 'Customer name is required'],
        trim: true,
      },
      phone: {
        type: String,
        required: [true, 'Customer phone is required'],
      },
      email: String,
      notes: String,
    },
    date: {
      type: Date,
      required: [true, 'Reservation date is required'],
    },
    time: {
      type: String,
      required: [true, 'Reservation time is required'],
    },
    guestCount: {
      type: Number,
      required: [true, 'Guest count is required'],
      min: 1,
      max: 50,
    },
    status: {
      type: String,
      enum: Object.values(RESERVATION_STATUS),
      default: RESERVATION_STATUS.PENDING,
    },
    occasion: {
      type: String,
      default: '',
    },
    specialRequests: String,
    assignedStaff: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    reminderSent: {
      type: Boolean,
      default: false,
    },
    seatedAt: Date,
    completedAt: Date,
  },
  { timestamps: true }
);

reservationSchema.index({ restaurant: 1, date: 1 });
reservationSchema.index({ restaurant: 1, status: 1 });
reservationSchema.index({ table: 1, date: 1 });

const Reservation = mongoose.model('Reservation', reservationSchema);
export default Reservation;
