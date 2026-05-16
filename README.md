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
    KOS ||--o{ KAMAR : has
    PENYEWA ||--o{ KONTRAK : creates
    KAMAR ||--o{ KONTRAK : used_in
    KONTRAK ||--o{ PEMBAYARAN : has

    KOS {
        ObjectId id PK
        String nama_kos
        String alamat
        String deskripsi
    }

    KAMAR {
        ObjectId id PK
        ObjectId kosId FK
        String nomor_kamar
        String tipe
        Number harga
        String status
    }

    PENYEWA {
        ObjectId id PK
        String nama
        String no_hp
        String email
        String ktpId UK
    }

    KONTRAK {
        ObjectId id PK
        ObjectId penyewaId FK
        ObjectId kamarId FK
        Date tgl_masuk
        Date tgl_keluar
        String status
    }

    PEMBAYARAN {
        ObjectId id PK
        ObjectId kontrakId FK
        String bulan
        Number jumlah
        Date tgl_bayar
        String status
    }
```

---

## 🔄 Application Flow

```mermaid
flowchart TD
    A([Start npm start]) --> B{Database Connection}
    B -- Fail --> C[Print Error] --> D([Exit])
    B -- Success --> E[Show Main Menu]

    E --> F{User Input}

    F -- 1 --> G[Kos Menu]
    F -- 2 --> H[Kamar Menu]
    F -- 3 --> I[Penyewa Menu]
    F -- 4 --> J[Kontrak Menu]
    F -- 5 --> K[Pembayaran Menu]

    G --> L[Select CRUD Operation]
    H --> L
    I --> L
    J --> L
    K --> L

    L --> M[Execute Repository Query]
    M --> E

    F -- 0 --> N[Exit Application]
    N --> O[Disconnect Database]
    O --> P([Exit])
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
