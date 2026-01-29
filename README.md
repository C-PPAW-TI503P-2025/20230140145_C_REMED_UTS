Cara Menjalankan Aplikasi

### 1. Setup Database MySQL
sql
CREATE DATABASE library_system;

### 2. Konfigurasi Environment
Edit file `backend/.env`:
env

### 3. Install Dependencies
bash
cd backend
npm install

### 4. Jalankan Server
bash
npm start
Server berjalan di: **http://localhost:3000**

### 5. Buka Frontend
Buka file `frontend/index.html` di browser

## Fitur Utama

- CRUD Buku (Admin)
- Pinjam Buku dengan Geolokasi (User)
- Riwayat Peminjaman (Admin)
- Single-Screen UI
- Refresh Button

## Testing dengan Postman

Import file: `Library_System_API.postman_collection.json`

**Headers untuk Admin:**
```
x-user-role: admin
```

**Headers untuk User:**
```
x-user-role: user
x-user-id: 1
```

##  Tech Stack

- **Backend:** Node.js, Express, MySQL, Sequelize
- **Frontend:** HTML, CSS, JavaScript
- **Database:** MySQL


### Test Endpoint API :

### 1. Get All Books
**Method:** `GET`  
**URL:** `http://localhost:3000/api/books`  
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/0b122dd9-5826-4813-9fe7-fc3cad347122" />

### 2. Get Book by ID
**Method:** `GET`  
**URL:** `http://localhost:3000/api/books/8`  
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/16ce9983-f2f0-4c5d-922a-24e160f128f0" />
jika tidak ada
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/e22813d2-f349-4b1b-acf5-9ac55732738d" />

### 3. Borrow Book
**Method:** `POST`  
**URL:** `http://localhost:3000/api/borrow`  
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/d5aaca7c-eb97-4a5c-ab9d-7dd90c6e6428" />

jika tidak bisa
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/50c7c295-29aa-4c05-9dda-5bd850013dd1" />
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/1e232b70-0bb2-4fb9-8e03-c3adf8b6e8f8" />
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/e1e795fd-e039-4890-930b-0191d5e3642a" />

### 4. Get User Borrow History
**Method:** `GET`  
**URL:** `http://localhost:3000/api/borrow/history`  
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/f337e40d-3215-4b3e-8981-f678c469f65e" />

## **ADMIN ENDPOINTS** (Require Admin Authentication)

### 5. Create New Book
**Method:** `POST`  
**URL:** `http://localhost:3000/api/books`
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/0b9ff941-6284-4e20-bcfc-30115ed13e6e" />

jika tidak bisa
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/c5b7f984-d603-44df-afde-7f47753fc955" />
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/763cb3db-33ed-4001-a65f-5193375ae6cb" />

### 6. Update Book
**Method:** `PUT`  
**URL:** `http://localhost:3000/api/books/14`  
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/986ad784-1f95-4c15-ad0a-4bd739dfed88" />

### 7. Delete Book
**Method:** `DELETE`  
**URL:** `http://localhost:3000/api/books/14`  
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/52c73be1-8b52-4f1c-873d-540251115cfc" />

jika tidak bisa
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/8d4276ef-80ec-478b-b79e-08f0d1f5d01f" />

### 8. Get All Borrow Logs (Admin)
**Method:** `GET`  
**URL:** `http://localhost:3000/api/borrow/admin-all`  
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/9936e76f-c15e-4d5a-822c-f0e33dcef482" />

### Tampilan di WEB :
tampilan bagian katalog buku
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/a9eaafdc-1f92-4f32-adf7-cb8da2eb2975" />

Admin :
Bagian menambah buku (Admin)
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/b98c714b-a986-4a35-aaa9-40079f1df294" />

Bagian kelola buku (Admin)
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/a9040d07-3709-4397-bb9f-674422194e05" />

Edit buku (Admin)
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/b0c34a55-8ff7-41a7-b423-e6c70db27630" />

Melihat riwayat peminjaman buku (Admin)
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/3a75b008-0baa-4393-b9b4-6edafefb5408" />

User :
Bagian halaman user
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/60df1002-9fb9-4e71-a1bf-d78f1d35220c" />

Bisa memilih buku yang ada
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/23fff820-0ef5-4f9b-bd7c-17c2e20eee95" />

Mendapatkan lokasi otomatis
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/d8b10295-6df7-4cd3-924c-d63468929262" />

### Tampilan Database :
Buku dan detail yang ditambahkan
id, tittle, author, stock, cretedAt, updateAt
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/458e750d-460f-4748-a9b9-9c2fcf8e4c8c" />

History user yang meminjam
id, userId, bookId, borrowDate, latitude, longtitude, createdAt, updateAt
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/f4d7f220-fe7d-422e-b118-8ebe2a31634f" />
