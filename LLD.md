# Smart Parking System - Low-Level Design

## 1. Objective
Build a backend system for a multi-floor parking lot. It supports vehicle entry/exit, parking spot allocation, fee calculation and live availability.

## 2. Assumptions
- Supported vehicle types: MOTORCYCLE, CAR and BUS.
- A spot is assigned only to the same spot type. This keeps the first version simple.
- Billing is hourly. Any partial hour is rounded up to a full hour.
- Minimum parking charge is one hour.
- Rates are sample values and can be changed in `src/services/parking.service.js`.
- Payment gateway integration is outside this assignment's current scope. The exit API calculates and records the amount.

## 3. Main entities and responsibilities
- **ParkingLot:** stores parking lot name and address.
- **ParkingFloor:** represents a floor belonging to a parking lot.
- **ParkingSpot:** stores spot number, supported vehicle type and availability.
- **Vehicle:** stores a vehicle number and its type.
- **ParkingTransaction:** stores check-in time, check-out time, allocated spot, fee and active/completed status.

## 4. Relationships
- One ParkingLot has many ParkingFloors.
- One ParkingFloor has many ParkingSpots.
- One Vehicle can have many ParkingTransactions over time.
- One ParkingSpot can be used by many ParkingTransactions over time, but only one active transaction at a time.

## 5. Spot allocation algorithm
1. Validate vehicle number and vehicle type.
2. Find or create the vehicle record.
3. Check that the vehicle does not already have an ACTIVE transaction.
4. Find an available spot matching the vehicle type.
5. Lock the selected database row inside a database transaction.
6. Mark the spot unavailable.
7. Create an ACTIVE parking transaction with the current entry time.
8. Commit the database transaction. If any step fails, Sequelize rolls back the changes.

## 6. Check-in / Check-out
### Check-in
The `POST /api/parking/entry` endpoint creates or finds the vehicle, allocates a matching spot and creates an ACTIVE transaction.

### Check-out
The `POST /api/parking/exit` endpoint finds the vehicle's ACTIVE transaction, records exit time, calculates the fee, marks the transaction COMPLETED and makes the spot available again.

## 7. Fee calculation
Sample hourly rates:
- MOTORCYCLE: Rs. 20/hour
- CAR: Rs. 40/hour
- BUS: Rs. 80/hour

`billableHours = max(1, ceil((exitTime - entryTime) / 1 hour))`

`totalAmount = billableHours * hourlyRate`

## 8. Concurrency handling
Entry and exit operations run inside Sequelize managed transactions. The spot lookup uses a row-level update lock (`LOCK.UPDATE`). The selected spot is marked unavailable and the parking transaction is created before commit. This prevents two concurrent entry requests from successfully claiming the same locked spot when the MySQL table engine supports transactions (use InnoDB).

For production use, add database constraints or a dedicated allocation table to enforce one active transaction per vehicle and spot, configure transaction isolation, and retry deadlocks where appropriate.

## 9. API list
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/parking/lots` | Create parking lot |
| GET | `/api/parking/lots` | List lots with floors and spots |
| POST | `/api/parking/floors` | Create floor |
| POST | `/api/parking/spots` | Create spot |
| GET | `/api/parking/availability` | Current availability by vehicle type |
| POST | `/api/parking/entry` | Check in vehicle |
| POST | `/api/parking/exit` | Check out vehicle and calculate fee |
| GET | `/api/parking/transactions` | List parking transactions |

## 10. Future improvements
- Support a larger spot for smaller vehicles if business rules allow it.
- Add payment gateway integration and payment status.
- Add admin authentication and role-based access.
- Add pagination, request validation and automated tests.
- Add parking-lot/floor filters to availability.
