<h1 align="center">🚗 Smart Parking System</h1>
<p align="center"> <a href="#installation">Installation</a> •<a href="#Running">Running</a> • <a href="#routes">Api Endpoints</a> • <a href="#function">Functionality</a> • <a href="#UML">UML Diagram</a> </p>

This is a Low level design project for a smart parking system. The system will be built using Node.js, Express, MongoDB, and TypeScript.

---

<h2 id="installation">⚙️ Installation</h2>

### 1️⃣ Clone the repository
```bash
git clone https://github.com/Sharifa26/smart_parking_system.git
cd smart-parking-system

```

### 2️⃣ Install dependencies
```bash
npm install
```

### 3️⃣ typescript setup
```bash
tsc
```
- Instructions to run typescript setup can be found [here](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html)
- click ctrl+shift+b to compile the typescript files

### 4️⃣ Environment Setup
Create a `.env` file in the root directory:

```ini
# MongoDB
MONGO_URI=YOUR_MONGO_URI

```

### 5️⃣ Run the server
```bash
npm run start
```

### 6️⃣ Seeding the database
```bash
npm run seed:spots
```
<p> the above command will seed the database with some parking spots <a href="./src/scripts/seedSpots.ts">here</a></p>
---


<h2 id="routes">🚀 API Endpoints</h2>

### Entry and Exit
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/entry` | Get parking spot by vehical number plate |
| `POST` | `/exit` | Get the total Parking Fee |

<details>
<summary>📌 Example: Entry</summary>

**Request**
```json
curl --location 'localhost:3000/api/parking/entry' \
--header 'Content-Type: application/json' \
--data '{
    "numberPlate": "TNL09478",
    "type": "car"
}'
```

**Response**
```json
{
    "message": "Vehicle parked successfully",
    "ticketId": "6909f5b437f4037eba99a942",
    "spotId": "69099e2363701736931f53c5",
    "vehicleId": "6909a53f36b5207a9535a819"
}
```

</details>

<details>
<summary>📌 Example: Exit</summary>

**Request**
```json
curl --location 'localhost:3000/api/parking/exit' \
--header 'Content-Type: application/json' \
--data '{
    "numberPlate": "TNL09478"
}'
```

**Response**
```json
{
    "message": "Vehicle exited successfully",
    "totalAmount": 20,
    "duration": "1 hours"
}
```
</details>

---


<h2 id="function">📝 Functionality</h2>

- 🚗Parking Spot Allocation
- ⛔️Vehicle Entry and Exit
- 📝Parking Fee Calculation
- 📝Parking Fee Payment
- 🚗Real- time updates
---

<h2 id="UML">📝 UML Diagram</h2>

![UML Diagram](./LLD.drawio.png)

<h2 id="postman">👩‍💻 Author</h2>

**Sharifa** ✨
📧 Contact: [sharifasheriff26@gmail.com](mailto:sharifasheriff26@gmail.com)