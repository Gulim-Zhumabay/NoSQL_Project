// Operation 8. How can a hotel manager remove an unused room with no booking history?
db = db.getSiblingDB("qonaq");

var unused = db.rooms.aggregate([{ $match: { $or: [{ type: "single" }, { type: "double" }], bookedDates: { $size: 0 } } }, { $lookup: { from: "bookings", localField: "_id", foreignField: "room._id", as: "history" } }, { $match: { history: { $size: 0 } } }, { $limit: 1 }]).toArray()[0];

if (unused) printjson(db.rooms.deleteOne({ _id: unused._id, bookedDates: { $size: 0 } }));
