import mongoose from "mongoose";
import validator from "validator";
import isEmail from "validator/lib/isEmail.js";

const reservationSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        minlength: [3, "first name must contain at least 3 characters!"],
        maxlength: [30, "first name cannot exceed 30 characters!"],
    },
    lastName: {
        type: String,
        required: true,
        minlength: [3, "last name must contain at least 3 characters!"],
        maxlength: [30, "last name cannot exceed 30 characters!"],
    },
    Email: {
        type: String,
        required: false,
        validate: [validator.isEmail, "provide a valid email!"],
    },
    phone: {
        type: String,
        required: true,
        minlength: [10, "phone number must contain only 10 digits!"],
        maxlength: [10, "phone number must contain only 10 digits!"],
    },
    date: {
        type: String,
        required: true,    
    },
});

export const Reservation = mongoose.model("Resevation", reservationSchema);