// Q6 (Operation 6). What are the guest's five latest bookings?

db = db.getSiblingDB("qonaq");

db.bookings.find({ guestId: ObjectId("030000000000000000000001") }).sort({ checkIn: -1 }).limit(5);