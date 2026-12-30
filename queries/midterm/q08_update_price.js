// Q8 (Operation 8). How can a hotel manager increase the price of a non-suite room by 5000 KZT?

db = db.getSiblingDB("qonaq");

db.rooms.updateOne({ hotelId: ObjectId("010000000000000000000001"), type: { $ne: "suite" } }, { $inc: { pricePerNight: NumberDecimal("5000") } });