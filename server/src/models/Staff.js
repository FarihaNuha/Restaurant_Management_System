import mongoose from 'mongoose';

const shiftSchema = new mongoose.Schema({
  day: {
    type: String,
    enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
  },
  start: String,
  end: String,
  isAvailable: { type: Boolean, default: true },
});

const staffSchema = new mongoose.Schema(
  {
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    name: {
      type: String,
      required: [true, 'Staff name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
    },
    phone: {
      type: String,
      default: '',
    },
    position: {
      type: String,
      required: [true, 'Position is required'],
    },
    department: {
      type: String,
      default: '',
    },
    role: {
      type: String,
      enum: ['chef', 'waiter', 'host', 'bartender', 'manager', 'cleaner', 'other'],
      default: 'other',
    },
    employeeId: {
      type: String,
      unique: true,
    },
    avatar: {
      type: String,
      default: '',
    },
    shifts: [shiftSchema],
    hourlyRate: {
      type: Number,
      default: 0,
    },
    employmentType: {
      type: String,
      enum: ['full-time', 'part-time', 'contract', 'intern'],
      default: 'full-time',
    },
    joinedDate: {
      type: Date,
      default: Date.now,
    },
    documents: [
      {
        name: String,
        url: String,
        type: String,
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
    notes: String,
  },
  { timestamps: true }
);

staffSchema.index({ restaurant: 1, department: 1 });
staffSchema.index({ email: 1 });

staffSchema.pre('save', function (next) {
  if (!this.employeeId) {
    const prefix = this.department.substring(0, 3).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    this.employeeId = `${prefix}-${random}`;
  }
  next();
});

const Staff = mongoose.model('Staff', staffSchema);
export default Staff;
