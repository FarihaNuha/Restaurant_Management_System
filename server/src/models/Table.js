import mongoose from 'mongoose';
import { TABLE_STATUS } from '../utils/constants.js';

const tableSchema = new mongoose.Schema(
  {
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: true,
    },
    number: {
      type: String,
      required: [true, 'Table number is required'],
    },
    section: {
      type: String,
      default: 'main',
    },
    capacity: {
      type: Number,
      required: [true, 'Capacity is required'],
      min: 1,
      max: 20,
    },
    status: {
      type: String,
      enum: Object.values(TABLE_STATUS),
      default: TABLE_STATUS.AVAILABLE,
    },
    shape: {
      type: String,
      enum: ['round', 'square', 'rectangle', 'oval'],
      default: 'round',
    },
    position: {
      x: { type: Number, default: 0 },
      y: { type: Number, default: 0 },
    },
    minCapacity: {
      type: Number,
      default: 1,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isSmoking: {
      type: Boolean,
      default: false,
    },
    isWindow: {
      type: Boolean,
      default: false,
    },
    isVip: {
      type: Boolean,
      default: false,
    },
    qrCode: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

tableSchema.index({ restaurant: 1, number: 1 }, { unique: true });
tableSchema.index({ restaurant: 1, section: 1 });
tableSchema.index({ restaurant: 1, status: 1 });

const Table = mongoose.model('Table', tableSchema);
export default Table;
