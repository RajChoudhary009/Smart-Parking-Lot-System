# Smart Parking System

A simple Smart Parking backend built with **Node.js, Express.js, MySQL and Sequelize**.

## Features
- Create parking lots, floors and spots.
- Register vehicles during entry.
- Allocate an available spot matching the vehicle type.
- Record entry and exit times.
- Calculate parking fee by hourly rate.
- Release the spot after checkout.
- View real-time spot availability.
- Use MySQL transactions and row locking during allocation.

## Requirements
- Node.js 18+
- MySQL 8+
- npm

## Setup

### 1. Clone and install
```bash
git clone <your-github-repository-url>
cd smart-parking-system
npm install
```

### 2. Create database
Run this in MySQL:
```sql
CREATE DATABASE smart_parking;
```

### 3. Configure environment
Copy `.env.example` to `.env` and update your MySQL username/password.

### 4. Create tables
```bash
npm run db:sync
```

### 5. Start server
```bash
npm run dev
```

Server: `http://localhost:5000`

## API examples

### Create parking lot
`POST /api/parking/lots`
```json
{
  "name": "City Parking",
  "address": "Main Road"
}
```

### Create floor
`POST /api/parking/floors`
```json
{
  "parkingLotId": 1,
  "floorNumber": 1
}
```

### Create parking spot
`POST /api/parking/spots`
```json
{
  "floorId": 1,
  "spotNumber": "C-01",
  "spotType": "CAR"
}
```
Allowed `spotType`: `MOTORCYCLE`, `CAR`, `BUS`.

### Vehicle entry
`POST /api/parking/entry`
```json
{
  "vehicleNumber": "BR01AB1234",
  "vehicleType": "CAR"
}
```

### Vehicle exit
`POST /api/parking/exit`
```json
{
  "vehicleNumber": "BR01AB1234"
}
```

### Availability
`GET /api/parking/availability`

### List parking lots
`GET /api/parking/lots`

### CRUD management routes
| Method | Endpoint | Purpose |
|---|---|---|
| PUT | `/api/parking/lots/:id` | Update parking lot |
| DELETE | `/api/parking/lots/:id` | Delete parking lot |
| PUT | `/api/parking/floors/:id` | Update floor |
| DELETE | `/api/parking/floors/:id` | Delete floor |
| PUT | `/api/parking/spots/:id` | Update spot |
| DELETE | `/api/parking/spots/:id` | Delete spot |
| GET | `/api/parking/vehicles` | List vehicles |
| PUT | `/api/parking/vehicles/:id` | Update vehicle |
| DELETE | `/api/parking/vehicles/:id` | Delete vehicle |

### List transactions
`GET /api/parking/transactions`

## Fee rates
- Motorcycle: Rs. 20 per hour
- Car: Rs. 40 per hour
- Bus: Rs. 80 per hour

Partial hours are rounded up. Minimum charge is one hour.

## Design document
See [LLD.md](./LLD.md) for entities, relationships, allocation algorithm, fee calculation and concurrency strategy.

## Important note
This is an assignment-level starter implementation. For production use, add stronger request validation, authentication, payment handling, automated tests, database constraints for active bookings, and deadlock retry handling.
