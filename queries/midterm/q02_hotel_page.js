// Operation 2. What information, rating and recent reviews does the selected hotel have?
db = db.getSiblingDB("qonaq");

db.hotels.findOne({ name: "Qonaq Saryarka Astana" });