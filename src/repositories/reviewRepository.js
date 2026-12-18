// REPOSITORIO de reseñas · MongoDB
// Es el ÚNICO archivo que usa el modelo Review: la sintaxis de MongoDB ($in, sort, skip, limit) solo se escribe aquí.
const Review = require("../models/review");

const create = (data) => Review.create(data);
const findByBooking = (bookingId) => Review.findOne({ bookingId: Number(bookingId) });

const findPageByTour = (tourId, { sortField, sortOrder, skip, limit }) => {
  const sort = sortField === "rating" ? { rating: sortOrder, _id: sortOrder } : { [sortField]: sortOrder };
  return Review.find({ tour: tourId })
    .sort(sort)
    .skip(skip)
    .limit(limit)
    .select("-__v -userId");
};

const countByTour = (tourId) => Review.countDocuments({ tour: tourId });

module.exports = { create, findByBooking, findPageByTour, countByTour };
