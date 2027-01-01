// Operation 7. How can guests add reviews after completed stays?
db = db.getSiblingDB("qonaq");

var stays = db.bookings.aggregate([{ $match: { $nor: [{ status: "cancelled" }, { status: "confirmed" }] } }, { $lookup: { from: "reviews", localField: "_id", foreignField: "bookingId", as: "existingReviews" } }, { $match: { existingReviews: { $size: 0 } } }, { $limit: 2 }]).toArray();

printjson(db.reviews.insertMany(stays.map(b => ({ hotelId: b.hotel._id, bookingId: b._id, guest: { _id: b.guestId, fullName: db.guests.findOne({ _id: b.guestId }).fullName }, rating: NumberInt(5), comment: "Excellent stay!", createdAt: new Date() }))));

stays.forEach(b => { var r = db.reviews.find({ hotelId: b.hotel._id }).sort({ createdAt: -1, _id: -1 }).toArray(); printjson(db.hotels.updateOne({ _id: b.hotel._id }, { $set: { ratingAvg: r.reduce((sum, x) => sum + Number(x.rating), 0) / r.length, ratingCount: NumberInt(r.length), recentReviews: r.slice(0, 5).map(x => ({ reviewId: x._id, guestName: x.guest.fullName, rating: x.rating, comment: x.comment, createdAt: x.createdAt })) } })); });
