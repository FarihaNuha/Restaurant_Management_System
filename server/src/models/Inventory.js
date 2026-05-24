import mongoose from 'mongoose';
import { INVENTORY_UNITS } from '../utils/constants.js';

const inventoryItemSchema = new mongoose.Schema(
  {
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: true,
    },
    name: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
    },
    quantity: {
      type: Number,
      required: true,
      default: 0,
    },
    unit: {
      type: String,
      enum: Object.values(INVENTORY_UNITS),
      default: INVENTORY_UNITS.PCS,
    },
    minQuantity: {
      type: Number,
      default: 10,
    },
    maxQuantity: {
      type: Number,
      default: 100,
    },
    reorderPoint: {
      type: Number,
      default: 20,
    },
    unitCost: {
      type: Number,
      default: 0,
    },
    supplier: {
      name: String,
      contact: String,
      email: String,
    },
    sku: {
      type: String,
      default: '',
    },
    location: {
      type: String,
      default: '',
    },
    expiryDate: Date,
    isLowStock: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

inventoryItemSchema.index({ restaurant: 1, category: 1 });
inventoryItemSchema.index({ restaurant: 1, isLowStock: 1 });
inventoryItemSchema.index({ name: 1, restaurant: 1 });

inventoryItemSchema.pre('save', function (next) {
  this.isLowStock = this.quantity <= this.reorderPoint;
  next();
});

const Inventory = mongoose.model('Inventory', inventoryItemSchema);
export default Inventory;
