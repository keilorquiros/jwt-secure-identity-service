import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    unique: true,
  },
  description: {
    type: String,
    required: [true, "Description is required"],
  },
  img: {
    type: Array,
    default: [{}],
  },
  numberProducts: {
    type: Number,
    default: 0,
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

categorySchema.set("toJSON", {
  virtuals: true,
  versionKey: false,
  transform: function (doc, ret: any, options) {
    delete ret._id;
    delete ret.__v;
  },
});

export const CategoryModel = mongoose.model("Category", categorySchema);
