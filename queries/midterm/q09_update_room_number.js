// Q9 (Operation 8). How can a hotel manager change a room number and keep its copies consistent?

db = db.getSiblingDB("qonaq");

var b = db.bookings.findOne({ status: "confirmed" });

db.rooms.updateOne({ _id: b.room._id }, { $set: { roomNumber: "999" } });

db.bookings.updateMany({ "room._id": b.room._id }, { $set: { "room.roomNumber": "999" } });