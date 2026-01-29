# 📮 Postman API Testing Guide - Library System

## Base URL
```
http://localhost:3000
```

---

## 📚 **PUBLIC ENDPOINTS** (No Authentication Required)

### 1. Get All Books
**Method:** `GET`  
**URL:** `http://localhost:3000/api/books`  
**Headers:** None required  

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Books retrieved successfully",
  "data": [
    {
      "id": 8,
      "title": "rembulan tenggelam diwajah mu",
      "author": "Tere Liye",
      "stock": 9,
      "createdAt": "2026-01-27T14:53:10.000Z",
      "updatedAt": "2026-01-29T09:13:01.000Z"
    }
  ]
}
```

---

### 2. Get Book by ID
**Method:** `GET`  
**URL:** `http://localhost:3000/api/books/8`  
**Headers:** None required  

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Book retrieved successfully",
  "data": {
    "id": 8,
    "title": "rembulan tenggelam diwajah mu",
    "author": "Tere Liye",
    "stock": 9
  }
}
```

**Error Response (404):**
```json
{
  "message": "Buku tidak ditemukan"
}
```

---

## 👤 **USER ENDPOINTS** (Require User Authentication)

### 3. Borrow Book
**Method:** `POST`  
**URL:** `http://localhost:3000/api/borrow`  

**Headers:**
```
Content-Type: application/json
x-user-role: user
x-user-id: 5
```

**Body (raw JSON):**
```json
{
  "bookId": 8,
  "latitude": -7.7956,
  "longitude": 110.3695
}
```

**Expected Response (201):**
```json
{
  "message": "Buku berhasil dipinjam",
  "data": {
    "userId": 5,
    "bookId": 8,
    "latitude": -7.7956,
    "longitude": 110.3695
  }
}
```

**Error Responses:**

**Missing Headers (400):**
```json
{
  "message": "Header x-user-role diperlukan"
}
```

**Invalid Book ID (404):**
```json
{
  "message": "Buku tidak ditemukan"
}
```

**Out of Stock (400):**
```json
{
  "message": "Stok buku habis"
}
```

**Invalid Latitude (400):**
```json
{
  "message": "Latitude harus antara -90 dan 90"
}
```

**Invalid Longitude (400):**
```json
{
  "message": "Longitude harus antara -180 dan 180"
}
```

---

### 4. Get User Borrow History
**Method:** `GET`  
**URL:** `http://localhost:3000/api/borrow/history`  

**Headers:**
```
x-user-role: user
x-user-id: 5
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Borrow history retrieved successfully",
  "data": [
    {
      "bookId": 8,
      "bookTitle": "rembulan tenggelam diwajah mu",
      "borrowDate": "2026-01-29T09:13:01.000Z",
      "latitude": -7.7956,
      "longitude": 110.3695
    }
  ]
}
```

---

## 🔐 **ADMIN ENDPOINTS** (Require Admin Authentication)

### 5. Create New Book
**Method:** `POST`  
**URL:** `http://localhost:3000/api/books`  

**Headers:**
```
Content-Type: application/json
x-user-role: admin
```

**Body (raw JSON):**
```json
{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "stock": 15
}
```

**Expected Response (201):**
```json
{
  "success": true,
  "message": "Book created successfully",
  "data": {
    "id": 14,
    "title": "Clean Code",
    "author": "Robert C. Martin",
    "stock": 15
  }
}
```

**Error Responses:**

**Missing Title (400):**
```json
{
  "message": "Title tidak boleh kosong"
}
```

**Missing Author (400):**
```json
{
  "message": "Author tidak boleh kosong"
}
```

**Negative Stock (400):**
```json
{
  "message": "Stock tidak boleh negatif"
}
```

---

### 6. Update Book
**Method:** `PUT`  
**URL:** `http://localhost:3000/api/books/14`  

**Headers:**
```
Content-Type: application/json
x-user-role: admin
```

**Body (raw JSON):**
```json
{
  "title": "Clean Code - Updated",
  "author": "Robert C. Martin",
  "stock": 20
}
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Book updated successfully",
  "data": {
    "id": 14,
    "title": "Clean Code - Updated",
    "author": "Robert C. Martin",
    "stock": 20
  }
}
```

**Error Response (404):**
```json
{
  "message": "Buku tidak ditemukan"
}
```

---

### 7. Delete Book
**Method:** `DELETE`  
**URL:** `http://localhost:3000/api/books/14`  

**Headers:**
```
x-user-role: admin
```

**Expected Response (200):**
```json
{
  "message": "Buku berhasil dihapus"
}
```

**Error Response (404):**
```json
{
  "message": "Buku tidak ditemukan"
}
```

---

### 8. Get All Borrow Logs (Admin)
**Method:** `GET`  
**URL:** `http://localhost:3000/api/borrow/admin-all`  

**Headers:**
```
x-user-role: admin
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "All borrow logs retrieved successfully",
  "data": [
    {
      "id": 13,
      "userId": 10,
      "bookId": 8,
      "bookTitle": "rembulan tenggelam diwajah mu",
      "borrowDate": "2026-01-29T09:13:01.000Z",
      "latitude": -7.7956,
      "longitude": 110.3695
    },
    {
      "id": 12,
      "userId": 2,
      "bookId": 4,
      "bookTitle": "Express.js Framework Guide",
      "borrowDate": "2026-01-27T14:53:10.000Z",
      "latitude": -7.2575,
      "longitude": 112.752
    }
  ]
}
```

---

## 🧪 **TESTING SCENARIOS**

### Scenario 1: Complete User Flow
1. **Get all books** → Find available book
2. **Borrow book** → Use book ID from step 1
3. **Check history** → Verify borrow record appears
4. **Get all books again** → Verify stock decreased

### Scenario 2: Admin Book Management
1. **Create book** → Add new book
2. **Update book** → Modify title/stock
3. **Get book by ID** → Verify changes
4. **Delete book** → Remove book
5. **Get book by ID** → Should return 404

### Scenario 3: Validation Testing
1. **Borrow without headers** → Should fail with 400
2. **Borrow with invalid latitude** (e.g., 100) → Should fail
3. **Create book with empty title** → Should fail
4. **Create book with negative stock** → Should fail

### Scenario 4: Error Handling
1. **Get non-existent book** → Should return 404
2. **Borrow out-of-stock book** → Should return 400
3. **Update non-existent book** → Should return 404
4. **Delete non-existent book** → Should return 404

---

## 📋 **POSTMAN COLLECTION SETUP**

### Step 1: Create New Collection
1. Open Postman
2. Click "New" → "Collection"
3. Name: "Library System API"

### Step 2: Add Environment Variables
1. Click "Environments" → "Create Environment"
2. Name: "Library Local"
3. Add variables:
   - `base_url` = `http://localhost:3000`
   - `user_id` = `5`
   - `admin_role` = `admin`
   - `user_role` = `user`

### Step 3: Create Folders
- 📁 Public Endpoints
- 📁 User Endpoints
- 📁 Admin Endpoints

### Step 4: Add Requests
Copy each endpoint above into the appropriate folder.

---

## 🎯 **QUICK TEST COMMANDS (cURL)**

### Get All Books
```bash
curl http://localhost:3000/api/books
```

### Borrow Book
```bash
curl -X POST http://localhost:3000/api/borrow \
  -H "Content-Type: application/json" \
  -H "x-user-role: user" \
  -H "x-user-id: 5" \
  -d "{\"bookId\":8,\"latitude\":-7.7956,\"longitude\":110.3695}"
```

### Create Book (Admin)
```bash
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -H "x-user-role: admin" \
  -d "{\"title\":\"Clean Code\",\"author\":\"Robert C. Martin\",\"stock\":15}"
```

### Get Borrow History (Admin)
```bash
curl http://localhost:3000/api/borrow/admin-all \
  -H "x-user-role: admin"
```

---

## ✅ **VALIDATION RULES SUMMARY**

### Book Validation
- `title`: Required, non-empty string
- `author`: Required, non-empty string
- `stock`: Required, integer ≥ 0

### Borrow Validation
- `bookId`: Required, positive integer
- `latitude`: Required, -90 to 90
- `longitude`: Required, -180 to 180

### Header Validation
- `x-user-role`: Required for all protected endpoints (`admin` or `user`)
- `x-user-id`: Required for user endpoints, must be positive integer

---

## 🚀 **READY TO TEST!**

1. Make sure server is running: `npm start`
2. Server should be at: `http://localhost:3000`
3. Import this guide into Postman
4. Start testing! 🎉

---

## 📞 **Support**

If you encounter any issues:
1. Check server is running
2. Verify headers are correct
3. Check request body format
4. Review error messages for specific validation failures
