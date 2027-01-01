// Operation 1. Search hotels by city. Which hotels in Astana have 3, 4 or 5 stars?
db = db.getSiblingDB("qonaq");

printjson(db.hotels.find({ city: "Astana", stars: { $in: [3, 4, 5] } }, { name: 1, city: 1, stars: 1, ratingAvg: 1, _id: 0 }).sort({ ratingAvg: -1 }).limit(5).toArray());
