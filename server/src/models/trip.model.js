import mongoose from "mongoose";

const tripSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    uploadedFile: {
      originalName: String,
      fileName: String,
      filePath: String,
      fileType: String,
    },

    extractedText: {
      type: String,
    },

    structuredData: {
      passenger_name: String,
      flight_number: String,
      departure_city: String,
      arrival_city: String,
      departure_date: String,
      departure_time: String,
      seat_number: String,

      hotel_name: String,
      hotel_checkin: String,
      hotel_checkout: String,
    },

    itinerary: {
      type: mongoose.Schema.Types.Mixed,
    },

    shareId: {
      type: String,
      unique: true,
    },

    preferences: {
      duration: String,
      budget: String,

      interests: [String],

      stayArea: String,

      travelStyle: String,
    },

    status: {
      type: String,
      enum: ["draft", "completed"],
      default: "draft",
    },
  },
  {
    timestamps: true,
  },
);

const Trip = mongoose.model("Trip", tripSchema);

export default Trip;
