// Operation 6. What are the guest's latest bookings at the selected hotel?

db = db.getSiblingDB("qonaq");

printjson(db.bookings.find({ guestId: ObjectId("030000000000000000000001"), "hotel._id": ObjectId("010000000000000000000001") }).sort({ checkIn: -1 }).limit(5).toArray());
