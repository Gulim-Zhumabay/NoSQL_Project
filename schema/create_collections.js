db = db.getSiblingDB("qonaq");

db.createCollection("hotels", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "name", "city", "address",
        "ratingAvg", "ratingCount", "recentReviews"
      ],
      properties: {
        _id: { bsonType: "objectId" },
        name: {
          bsonType: "string",
          minLength: 2,
          maxLength: 100
        },
        city: { bsonType: "string" },
        address: {
          bsonType: "object",
          required: ["street", "zip"],
          properties: {
            street: { bsonType: "string" },
            zip: {
              bsonType: "string",
              pattern: "^[0-9]{6}$"
            }
          }
        },
        stars: {
          bsonType: "int",
          minimum: 1,
          maximum: 5
        },
        ratingAvg: {
          bsonType: "number",
          minimum: 0,
          maximum: 5
        },
        ratingCount: {
          bsonType: "int",
          minimum: 0
        },
        recentReviews: {
          bsonType: "array",
          maxItems: 5,
          items: {
            bsonType: "object",
            required: [
              "reviewId", "guestName",
              "rating", "createdAt"
            ],
            properties: {
              reviewId: { bsonType: "objectId" },
              guestName: { bsonType: "string" },
              rating: {
                bsonType: "int",
                minimum: 1,
                maximum: 5
              },
              comment: {
                bsonType: "string",
                maxLength: 1000
              },
              createdAt: { bsonType: "date" }
            }
          }
        }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});

db.createCollection("rooms", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "hotelId", "roomNumber", "type",
        "pricePerNight", "capacity", "bookedDates"
      ],
      properties: {
        _id: { bsonType: "objectId" },
        hotelId: { bsonType: "objectId" },
        roomNumber: { bsonType: "string" },
        type: {
          enum: ["single", "double", "suite"]
        },
        pricePerNight: {
          bsonType: "decimal",
          minimum: 0,
          exclusiveMinimum: true
        },
        capacity: {
          bsonType: "int",
          minimum: 1,
          maximum: 6
        },
        amenities: {
          bsonType: "array",
          items: { bsonType: "string" }
        },
        bookedDates: {
          bsonType: "array",
          maxItems: 365,
          items: { bsonType: "date" }
        }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});

db.createCollection("guests", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["fullName", "email"],
      properties: {
        _id: { bsonType: "objectId" },
        fullName: {
          bsonType: "string",
          minLength: 2,
          maxLength: 100
        },
        email: {
          bsonType: "string",
          pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$"
        },
        phone: {
          bsonType: "string",
          pattern: "^\\+7[0-9]{10}$"
        }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});

db.createCollection("bookings", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "guestId", "hotel", "room",
        "checkIn", "checkOut", "totalPrice",
        "status", "createdAt"
      ],
      properties: {
        _id: { bsonType: "objectId" },
        guestId: { bsonType: "objectId" },
        hotel: {
          bsonType: "object",
          required: ["_id", "name"],
          properties: {
            _id: { bsonType: "objectId" },
            name: { bsonType: "string" }
          }
        },
        room: {
          bsonType: "object",
          required: ["_id", "roomNumber"],
          properties: {
            _id: { bsonType: "objectId" },
            roomNumber: { bsonType: "string" }
          }
        },
        checkIn: { bsonType: "date" },
        checkOut: { bsonType: "date" },
        totalPrice: {
          bsonType: "decimal",
          minimum: 0,
          exclusiveMinimum: true
        },
        status: {
          enum: ["confirmed", "cancelled", "completed"]
        },
        createdAt: { bsonType: "date" }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});

db.createCollection("reviews", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "hotelId", "bookingId", "guest",
        "rating", "createdAt"
      ],
      properties: {
        _id: { bsonType: "objectId" },
        hotelId: { bsonType: "objectId" },
        bookingId: { bsonType: "objectId" },
        guest: {
          bsonType: "object",
          required: ["_id", "fullName"],
          properties: {
            _id: { bsonType: "objectId" },
            fullName: { bsonType: "string" }
          }
        },
        rating: {
          bsonType: "int",
          minimum: 1,
          maximum: 5
        },
        comment: {
          bsonType: "string",
          maxLength: 1000
        },
        createdAt: { bsonType: "date" }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});

print("Qonaq collections created successfully!");
printjson(db.getCollectionNames());
