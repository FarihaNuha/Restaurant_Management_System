import mongoose from 'mongoose';

const restaurantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Restaurant name is required'],
      trim: true,
      maxlength: 200,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      default: '',
    },
    logo: {
      type: String,
      default: '',
    },
    coverImage: {
      type: String,
      default: '',
    },
    cuisine: {
      type: [String],
      default: [],
    },
    contact: {
      phone: { type: String, default: '' },
      email: { type: String, default: '' },
      website: { type: String, default: '' },
    },
    address: {
      street: { type: String, default: '' },
      city: { type: String, default: '' },
      state: { type: String, default: '' },
      zipCode: { type: String, default: '' },
      country: { type: String, default: 'US' },
    },
    settings: {
      currency: { type: String, default: 'USD' },
      timezone: { type: String, default: 'America/New_York' },
      taxRate: { type: Number, default: 0 },
      serviceCharge: { type: Number, default: 0 },
      defaultTableCapacity: { type: Number, default: 4 },
      openingHours: {
        monday: { open: String, close: String },
        tuesday: { open: String, close: String },
        wednesday: { open: String, close: String },
        thursday: { open: String, close: String },
        friday: { open: String, close: String },
        saturday: { open: String, close: String },
        sunday: { open: String, close: String },
      },
    },
    subscription: {
      plan: {
        type: String,
        enum: ['essential', 'michelin', 'corporate'],
        default: 'essential',
      },
      status: {
        type: String,
        enum: ['active', 'trial', 'expired', 'cancelled'],
        default: 'trial',
      },
      expiresAt: Date,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

restaurantSchema.index({ slug: 1 });
restaurantSchema.index({ 'subscription.status': 1 });

restaurantSchema.pre('save', function (next) {
  if (this.isModified('name') && !this.slug) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  next();
});

const Restaurant = mongoose.model('Restaurant', restaurantSchema);
export default Restaurant;
