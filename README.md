# 🏠 Room Rental Data Tracker (CLI App)
![NodeJS](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![CLI App](https://img.shields.io/badge/CLI-Terminal_App-0a0a0a?style=for-the-badge&logo=windows-terminal&logoColor=white)


A lightweight Command Line Interface (CLI) application for managing boarding house operations. Built with Node.js and MongoDB using the Repository Pattern for a clean, modular, and maintainable architecture.

## 📌 Features

- **Property Management**: Register and manage boarding house locations.
- **Room Management**: Track room availability, types, and pricing.
- **Tenant Management**: Record tenant demographics and legal identities.
- **Contract Management**: Manage lease agreements between tenants and specific rooms.
- **Financial Tracking**: Monitor monthly rent payments and outstanding balances.
- **Full CRUD Operations**: Seamless Create, Read, Update, and Delete capabilities across 5 isolated MongoDB collections.

---

## 📂 Architecture & Project Structure

The project adopts a Layered Architecture (Repository Pattern) to cleanly separate the database logic from the presentation layer:

```text
koskosan/
├── index.js              # Application entry point (Main Loop)
├── seed.js               # Database seeder for dummy data generation
├── .env                  # Environment variables (Ignored by Git)
├── package.json          # Project metadata and dependencies
└── src/
    ├── db.js             # MongoDB connection configuration
    ├── helpers/          # Utility functions (e.g., CLI prompts)
    ├── models/           # Mongoose schemas (5 collections)
    ├── repositories/     # Database interaction layer (CRUD logic)
    └── menus/            # Presentation layer (CLI interface logic)
```

---

## 📊 Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    KOS ||--o{ KAMAR : memiliki
    PENYEWA ||--o{ KONTRAK : membuat
    KAMAR ||--o{ KONTRAK : dipakai_dalam
    KONTRAK ||--o{ PEMBAYARAN : memiliki

    KOS {
        ObjectId _id
        string nama_kos
        string alamat
        string deskripsi
    }

    KAMAR {
        ObjectId _id
        string nomor_kamar
        string tipe
        number harga
        string status
        ObjectId kosId
    }

    PENYEWA {
        ObjectId _id
        string nama
        string no_hp
        string email
        string ktpId
    }

    KONTRAK {
        ObjectId _id
        ObjectId penyewaId
        ObjectId kamarId
        date tgl_masuk
        date tgl_keluar
        string status
    }

    PEMBAYARAN {
        ObjectId _id
        ObjectId kontrakId
        string bulan
        number jumlah
        date tgl_bayar
        string status
    }
```

---

## 🔄 Application Flow

```mermaid
flowchart TD
    Start([Start: npm start]) --> DBConn{Database Connection}
    DBConn -- Fail --> Error[Print Error] --> EndFail([Exit])
    DBConn -- Success --> MainMenu[Show Main Menu]
    
    MainMenu --> Pilihan{User Input}
    
    Pilihan -- "1" --> M1[Kos Menu]
    Pilihan -- "2" --> M2[Kamar Menu]
    Pilihan -- "3" --> M3[Penyewa Menu]
    Pilihan -- "4" --> M4[Kontrak Menu]
    Pilihan -- "5" --> M5[Pembayaran Menu]
    
    M1 --> CRUD[Select: Create/Read/Update/Delete]
    M2 --> CRUD
    M3 --> CRUD
    M4 --> CRUD
    M5 --> CRUD
    
    CRUD --> Execute[Execute Repository Query]
    Execute --> MainMenu
    
    Pilihan -- "0" --> ExitMain[Exit Application]
    ExitMain --> DBDisconnect[Disconnect Database] --> EndSuccess([Exit])
```

---

## ⚙️ Setup & Installation

### 1. Install Dependencies
Ensure Node.js is installed, then run:
```bash
npm install
```

### 2. Configure Database
Create a `.env` file in the root directory and add your MongoDB connection string:
```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/koskosan
```

### 3. Generate Dummy Data (Optional)
Populate the database with sample data for demonstration purposes:
```bash
npm run seed
```

### 4. Run Application
```bash
npm start
```

---

## 🛠️ Tech Stack
- **Runtime**: Node.js
- **Database**: MongoDB (Local or Atlas)
- **ODM**: Mongoose (`^8.0.0`)
- **Environment**: Dotenv (`^16.0.0`)
