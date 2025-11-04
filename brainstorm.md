### summarize

the parking lot is a place where vehicles can park.

## Planning

- Parking lot has- "Parking spots for All types of vehicles".
- parking lot has - "Floors".
- parking lot has - "Parking spots under each floor".
- Each Parking floor may be Under maintenance.
- parking lot has - "One Entry and Exit".
- parking lot has - "has Display Screen".
- parking lot has - "Tickets".
- parking lot has - "Capacity - 100".
- parking lot has - "Spot type - small, medimum,large".
- parking lot has - "Spot type Capacity - [small:50, medium:20, large:30]".
- parking lot has - "Spot type Price - [small:10, medium:20, large:30]".

## Entities
- Vehicle
- parking floor 
- parking spot
- parking spot type
- Display Screen
- Entry point
- Exit point
- Ticket
- payment

## Relationships

Vehicle - parking lot
parking lot - parking floor
parking floor - parking spot
parking spot - parking spot type
parking spot type - parking spot capacity
parking spot type - parking spot price
parking spot - Display Screen
parking spot - Entry point
parking spot - Exit point
Entry point - Exit point
Entry point - Display Screen
Exit point - Display Screen
Vehicle - Ticket
Ticket - payment

## Attributes and Methods

vehicle:
 + id
 + number plate
 + type
---
createVehicle(numberPlate, type)
findVehicleById(id)
findVehicleByNumber(numberPlate)
getAllVehicles()
deleteVehicle(id)

Display Screen:
 + id
 + parking lot id
 + parking spot id
 + vehicle id

parking Spot:
 + id
 + size : Enum [small, medium, large]
 + Occupied: Boolean
 + IsMaintenance: Boolean
 + parked vehicles:
---
parkvehicle(vehicle):boolean
unPark(vehicle)
underMaintenance()
isActive()

Parking Floor:
 + id
 + parking spots: List[parking spot]
 + isMaintenance: Boolean
 ---
 getAvailableSpot(size):parking spot || null
 underMaintenance()


 Entry point:
 + id
 + parking lot id
---
createEntry(parking lot id)
deleteEntry(id)

Exit point:
 + id
 + parking lot id
---
createExit(parking lot id)
deleteExit(id)

Ticket:
 + id
 + vehicle id
 + parking lot id
 + parking spot id
 + parking lot id
 + parking spot id
--- 
createTicket(vehicle id, parking lot id, parking spot id)
deleteTicket(id)
