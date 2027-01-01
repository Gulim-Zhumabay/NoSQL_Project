// Operation 4. How can a guest book an available room?
db = db.getSiblingDB("qonaq");

var room = db.rooms.findOneAndUpdate({ hotelId: ObjectId("010000000000000000000001"), bookedDates: { $nin: [ISODate("2027-01-10"), ISODate("2027-01-11")] } }, { $push: { bookedDates: { $each: [ISODate("2027-01-10"), ISODate("2027-01-11")] } } });

printjson(db.bookings.insertOne({ _id: ObjectId("ff0000000000000000000001"), guestId: ObjectId("030000000000000000000001"), hotel: { _id: room.hotelId, name: "Qonaq Saryarka Astana" }, room: { _id: room._id, roomNumber: room.roomNumber }, checkIn: ISODate("2027-01-10T14:00:00Z"), checkOut: ISODate("2027-01-12T12:00:00Z"), totalPrice: NumberDecimal(String(Number(room.pricePerNight.toString()) * 2)), status: "confirmed", createdAt: new Date() }));
