db = db.getSiblingDB("qonaq");

function checkReferences(collection, field, target) {
  const result = db.getCollection(collection).aggregate([
    {
      $lookup: {
        from: target,
        localField: field,
        foreignField: "_id",
        as: "referenceCheck"
      }
    },
    {
      $match: {
        referenceCheck: { $size: 0 }
      }
    },
    {
      $count: "invalidReferences"
    }
  ]).toArray();

  print(
    collection + "." + field + " -> " + target + ": " +
    (result.length === 0 ? 0 : result[0].invalidReferences)
  );
}

checkReferences("rooms", "hotelId", "hotels");

checkReferences("bookings", "guestId", "guests");
checkReferences("bookings", "hotel._id", "hotels");
checkReferences("bookings", "room._id", "rooms");

checkReferences("reviews", "hotelId", "hotels");
checkReferences("reviews", "bookingId", "bookings");
checkReferences("reviews", "guest._id", "guests");