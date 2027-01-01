// Operation 5. How can a guest cancel a booking and make the room available again?
db = db.getSiblingDB("qonaq");

var booking = db.bookings.findOne({ _id: ObjectId("ff0000000000000000000001") });

printjson(db.bookings.updateOne({ _id: booking._id }, { $set: { status: "cancelled" } }));

printjson(db.rooms.updateOne({ _id: booking.room._id }, { $pull: { bookedDates: { $in: [ISODate("2027-01-10"), ISODate("2027-01-11")] } } }));
