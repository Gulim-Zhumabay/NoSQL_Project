## Qonaq - Hotel Booking Platform
## SE-2539
## Team Members
- Zhasmira Mamyrbayeva
- Gulim Zhumabay

Topic 8: Hotel Booking Platform

## Project Overview
Qonaq is a hotel booking platform in Kazakhstan. Guests can search for hotels, check room availability, create or cancel bookings, and leave reviews. Hotel managers can manage room information and prices.

## Requirements
- MongoDB Community Server 9.0.8
- MongoDB Shell (mongosh) 2.14.2
- MongoDB Compass, optional, for database visualization
- MongoDB Database Tools 100.20.1 or 100.16.1
- Python 3.14.3
- PyMongo 4.20.3

These instructions are written for Windows PowerShell.
MongoDB Community Server must be installed and running locally.
Make sure mongosh, Python and Git are available in PATH.
If a tool is not available in PATH, use its full executable path.
Git is optional if the repository is downloaded as a ZIP file.

## 1. Download the Project
Clone the repository using Git: 
- git clone https://github.com/Gulim-Zhumabay/NoSQL_Project.git
- cd NoSQL_Project

Alternatively, download the repository as a ZIP file and extract it.

Run all following commands from the project root using PowerShell.

## 2. Configure the Connection
Start the local MongoDB Server.

Set the MongoDB connection string: $env:MONGODB_URI = "mongodb://localhost:27017"

Set the path to mongoimport: $mongoimport = "C:\Program Files\MongoDB\Tools\100\bin\mongoimport.exe"

Change this path if MongoDB Database Tools are installed in a different folder on your laptop.

## 3. Create Collections
Run this command on an empty qonaq database: mongosh $env:MONGODB_URI --file schema/create_collections.js

The script creates five collections with schema validation:
- hotels
- rooms
- guests
- bookings
- reviews

## 4. Generate Data
Run the Python generator: python data/generate_data.py

The script generates fictional and reproducible data in MongoDB Extended JSON format.

| Collection | Documents |
|---|---:|
| hotels | 50 |
| rooms | 1250 |
| guests | 1000 |
| bookings | 1500 |
| reviews | 400 |
| Total | 4200 |

## 5. Import Data
- Import hotels using mongoimport:

& $mongoimport --uri $env:MONGODB_URI --db qonaq --collection hotels --file data/hotels.json --jsonArray --stopOnError

- Import rooms:

& $mongoimport --uri $env:MONGODB_URI --db qonaq --collection rooms --file data/rooms.json --jsonArray --stopOnError

- Import guests using insertMany:

mongosh $env:MONGODB_URI --eval "db.getSiblingDB('qonaq').guests.insertMany(EJSON.parse(require('fs').readFileSync('data/guests.json', 'utf8')))"

- Import bookings:

& $mongoimport --uri $env:MONGODB_URI --db qonaq --collection bookings --file data/bookings.json --jsonArray --stopOnError


- Import reviews:

& $mongoimport --uri $env:MONGODB_URI --db qonaq --collection reviews --file data/reviews.json --jsonArray --stopOnError


## 6. Check References
mongosh $env:MONGODB_URI --file data/check_references.js

All seven checks should return 0 invalid references.

## 7. Run CRUD Queries
Run the following files in order:
- mongosh $env:MONGODB_URI --file queries/midterm/q01_search_hotels.js
- mongosh $env:MONGODB_URI --file queries/midterm/q02_hotel_page.js
- mongosh $env:MONGODB_URI --file queries/midterm/q03_available_rooms.js
- mongosh $env:MONGODB_URI --file queries/midterm/q04_create_booking.js
- mongosh $env:MONGODB_URI --file queries/midterm/q05_cancel_booking.js
- mongosh $env:MONGODB_URI --file queries/midterm/q06_booking_history.js
- mongosh $env:MONGODB_URI --file queries/midterm/q07_add_reviews.js
- mongosh $env:MONGODB_URI --file queries/midterm/q08_update_price.js
- mongosh $env:MONGODB_URI --file queries/midterm/q09_update_room_number.js
- mongosh $env:MONGODB_URI --file queries/midterm/q10_delete_room.js

The write queries modify the original dataset.
Run them only once and in the specified order.

For a new demonstration, rebuild the original test database first.

## 8. Run the Python Application
Install PyMongo: python -m pip install pymongo==4.20.3

Run the application: python app/connect.py

The application performs two operations:
- Read: search for hotels in Astana.
- Write: increase the room price by 5000 KZT.

## 9. Database Design Patterns
The project uses three MongoDB design patterns:
- Computed Pattern
- Subset Pattern
- Extended Reference Pattern

## Conclusion
In this project, we turned our data model from Assignment 3 into a working MongoDB database. We created five collections with schema validation, generated 4200 documents, checked references between collections, and implemented 10 CRUD queries. We also connected MongoDB to a Python application to perform read and write operations.

The provided scripts and instructions allow users to recreate the database from scratch. This project helped us understand how MongoDB can be used to build and manage a hotel booking platform.

All data used in this project is generated for educational purposes.