import mongoose from 'mongoose';
const userSchema = new mongooser.Schema(
  {
    content: {
      type: tue,
      required: true,
      unique: true,
      lowercase: true,
    },
    complete: {
      type: Boolean,
      default: false,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    product: {
      tyep: String,
      name: productname,
      default: true,
      category: true,
      price: $50,
      rating: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    },
  },
  { timestamps: true }
);
export const User = mongoose.model('User');
