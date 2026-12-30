"""Generate reproducible, fictional Qonaq data as MongoDB Extended JSON."""
import json
import random
from collections import defaultdict
from datetime import date, timedelta
from pathlib import Path

random.seed(42)
OUTPUT = Path(__file__).resolve().parent
TODAY = date(2026, 12, 30)

def oid(collection, number):
    return {"$oid": f"{collection:02x}{number:022x}"}

def integer(value):
    return {"$numberInt": str(value)}

def money(value):
    return {"$numberDecimal": f"{value}.00"}

def day(value, time="00:00:00"):
    return {"$date": f"{value.isoformat()}T{time}Z"}

def write(name, documents):
    with (OUTPUT / f"{name}.json").open("w", encoding="utf-8") as file:
        json.dump(documents, file, ensure_ascii=False, indent=2)
    print(f"{name}: {len(documents)} documents")

hotels, rooms, guests, bookings, reviews = [], [], [], [], []
cities = ["Astana", "Almaty", "Shymkent", "Karaganda", "Aktau"]
hotel_names = ["Saryarka", "Dala", "Samal", "Arman", "Aspan",
               "Tulpar", "Alatau", "Orda", "Koktem", "Sunrise"]
first_names = ["Aruzhan", "Aigerim", "Dana", "Ali", "Dias",
               "Amina", "Miras", "Adil", "Tomiris", "Azamat"]
last_names = ["Saparov", "Akhmetova", "Nurgali", "Omarov", "Sadykova",
              "Kenzhe", "Asanova", "Tulegen", "Muratov", "Bekova"]
room_weights = []
for i in range(1, 51):
    city = cities[(i - 1) // 10]
    hotel = {
        "_id": oid(1, i),
        "name": f"Qonaq {hotel_names[(i - 1) % 10]} {city}",
        "city": city,
        "address": {"street": f"Example Street {i}", "zip": f"{10000+i:06d}"},
        "stars": integer(random.choices([2, 3, 4, 5], [5, 20, 50, 25])[0]),
        "ratingAvg": {"$numberDouble": "0.0"},
        "ratingCount": integer(0),
        "recentReviews": []
    }
    hotels.append(hotel)
    popularity = random.choice([1, 1, 2, 3, 8, 15])
    for j in range(1, 26):
        room_type = random.choices(["single", "double", "suite"], [30, 55, 15])[0]
        capacity = {"single": 1, "double": 2, "suite": 4}[room_type]
        price = random.randrange(15_000, 45_000, 1000) * {"single": 1, "double": 2, "suite": 3}[room_type]
        rooms.append({
            "_id": oid(2, len(rooms)+1),
            "hotelId": hotel["_id"],
            "roomNumber": str(100+j),
            "type": room_type,
            "pricePerNight": money(price),
            "capacity": integer(capacity),
            "amenities": ["wifi", "tv"] + (["minibar"] if room_type == "suite" else []),
            "bookedDates": []
        })
        room_weights.append(popularity)

for i in range(1, 1001):
    guests.append({
        "_id": oid(3, i),
        "fullName": f"{random.choice(first_names)} {random.choice(last_names)}",
        "email": f"guest{i}@example.test"
    })

hotel_by_id = {h["_id"]["$oid"]: h for h in hotels}
occupied = defaultdict(set)
guest_weights = [8 if i < 100 else 1 for i in range(len(guests))]

for i in range(1, 1501):
    while True:
        room = random.choices(rooms, weights=room_weights)[0]
        room_key = room["_id"]["$oid"]
        start = TODAY + timedelta(days=random.randint(-180, 90))
        nights = random.randint(1, 5)
        end = start + timedelta(days=nights)
        dates = {start + timedelta(days=j) for j in range(nights)}
        cancelled = random.random() < 0.08
        if cancelled or not (dates & occupied[room_key]):
            break

    hotel = hotel_by_id[room["hotelId"]["$oid"]]
    guest = random.choices(guests, weights=guest_weights)[0]
    status = "cancelled" if cancelled else ("completed" if end <= TODAY else "confirmed")
    if not cancelled:
        occupied[room_key].update(dates)

    created = min(start, TODAY) - timedelta(days=random.randint(1, 30))
    price = int(room["pricePerNight"]["$numberDecimal"].split(".")[0])
    bookings.append({
        "_id": oid(4, i),
        "guestId": guest["_id"],
        "hotel": {"_id": hotel["_id"], "name": hotel["name"]},
        "room": {"_id": room["_id"], "roomNumber": room["roomNumber"]},
        "checkIn": day(start, "14:00:00"),
        "checkOut": day(end, "12:00:00"),
        "totalPrice": money(price * nights),
        "status": status,
        "createdAt": day(created, "10:00:00")
    })

for room in rooms:
    room["bookedDates"] = [day(d) for d in sorted(occupied[room["_id"]["$oid"]])
                           if TODAY <= d < TODAY + timedelta(days=365)]

guest_by_id = {g["_id"]["$oid"]: g for g in guests}
reviews_by_hotel = defaultdict(list)
completed = [b for b in bookings if b["status"] == "completed"]
comments = {
    1: "The stay was disappointing.",
    2: "The room needs improvement.",
    3: "An average stay.",
    4: "Comfortable room and helpful staff.",
    5: "Excellent stay. Would recommend."
}

for i, booking in enumerate(random.sample(completed, 400), 1):
    guest = guest_by_id[booking["guestId"]["$oid"]]
    rating = random.choices([1, 2, 3, 4, 5], [3, 6, 15, 34, 42])[0]
    checkout = date.fromisoformat(booking["checkOut"]["$date"][:10])
    created = min(TODAY, checkout + timedelta(days=random.randint(1, 7)))
    review = {
        "_id": oid(5, i),
        "hotelId": booking["hotel"]["_id"],
        "bookingId": booking["_id"],
        "guest": {"_id": guest["_id"], "fullName": guest["fullName"]},
        "rating": integer(rating),
        "comment": comments[rating],
        "createdAt": day(created, "15:00:00")
    }
    reviews.append(review)
    reviews_by_hotel[review["hotelId"]["$oid"]].append(review)

for hotel in hotels:
    related = reviews_by_hotel[hotel["_id"]["$oid"]]
    hotel["ratingCount"] = integer(len(related))
    average = sum(int(r["rating"]["$numberInt"]) for r in related) / len(related) if related else 0.0
    hotel["ratingAvg"] = {"$numberDouble": str(round(average, 2))}
    newest = sorted(related, key=lambda r: (r["createdAt"]["$date"], r["_id"]["$oid"]), reverse=True)[:5]
    hotel["recentReviews"] = [
        {"reviewId": r["_id"], "guestName": r["guest"]["fullName"],
         "rating": r["rating"], "comment": r["comment"], "createdAt": r["createdAt"]}
        for r in newest
    ]

for name, documents in [("hotels", hotels), ("rooms", rooms), ("guests", guests),
                        ("bookings", bookings), ("reviews", reviews)]:
    write(name, documents)
