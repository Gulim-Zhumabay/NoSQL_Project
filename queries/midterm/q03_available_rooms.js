// Operation 3. Which rooms are available for the selected dates and budget?
db = db.getSiblingDB("qonaq");

printjson(db.rooms.find({ $and: [{ hotelId: ObjectId("010000000000000000000001") }, { pricePerNight: { $gt: NumberDecimal("0"), $lte: NumberDecimal("80000") } }, { bookedDates: { $not: { $elemMatch: { $gte: ISODate("2027-01-10"), $lt: ISODate("2027-01-12") } } } }] }).sort({ pricePerNight: 1 }).toArray());
