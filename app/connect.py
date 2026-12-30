
import os
from pymongo import MongoClient
from bson import ObjectId
from bson.decimal128 import Decimal128

uri = os.environ["MONGODB_URI"]

with MongoClient(uri) as client:
    db = client["qonaq"]

    print("Connected to Qonaq!")

    print("\nHotels in Astana:")

    hotels = db.hotels.find(
        {"city": "Astana", "stars": {"$in": [3, 4, 5]}},
        {"_id": 0, "name": 1, "stars": 1, "ratingAvg": 1}
    ).sort("ratingAvg", -1).limit(5)

    for hotel in hotels:
        print(hotel)

    result = db.rooms.update_one(
        {
            "hotelId": ObjectId("010000000000000000000001"),
            "type": {"$ne": "suite"}
        },
        {"$inc": {"pricePerNight": Decimal128("5000")}}
    )

    print("\nRoom price update:")
    print("Matched documents:", result.matched_count)
    print("Modified documents:", result.modified_count)
