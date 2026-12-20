# P2-Challenge-1 (Server Side)

# API Documentation - Mayoutfit

Base URL: `http://localhost:3000`

## Endpoints

**Authentication**
- `POST /register`
- `POST /login`

**Products**
- `GET /products`
- `GET /products/:id`
- `POST /products`
- `PUT /products/:id`
- `PATCH /products/:id`
- `DELETE /products/:id`

**Categories**
- `GET /categories`
- `POST /categories`
- `PUT /categories/:id`
- `DELETE /categories/:id`

**Public**
- `GET /pub/products`
- `GET /pub/products/:id`
- `GET /pub/categories`

---

## POST /register

Request header: `Content-Type: application/json`

Request body:
```json
{
  "username": "admin_nadia",
  "email": "nadia.admin@mayoutfit.com",
  "password": "password123",
  "phoneNumber": "081234567801",
  "address": "Jl. Kemang Raya No. 12, Jakarta Selatan"
}
```

Response (201 - Created):
```json
{
  "message": "user admin_nadia has been created",
  "user": {
    "username": "admin_nadia",
    "email": "nadia.admin@mayoutfit.com",
    "role": "staff"
  }
}
```

Error: `400` (data wajib kosong / validasi gagal), `500` (server error).

> Contoh menggunakan data user yang diberikan. Jika email sudah ada dari seeding, register akan gagal. User baru selalu ber-role `staff`.

## POST /login

Request header: `Content-Type: application/json`

Request body:
```json
{
  "email": "nadia.admin@mayoutfit.com",
  "password": "password123"
}
```

Response (200 - OK), contoh untuk akun admin dari seeding:
```json
{
  "message": "login successful",
  "access_token": "<access_token>",
  "user": {
    "id": 1,
    "email": "nadia.admin@mayoutfit.com",
    "role": "admin"
  }
}
```

Error: `400` (email/password kosong), `401` (email/password salah), `500` (server error).

> Token merupakan placeholder dan ID mengikuti database. Dengan `errorHandler` saat ini, credential salah mengembalikan `"Invalid or expired token"`.

## GET /products

Request header: `Authorization: Bearer <access_token>` (jika dipasang authentication pada router utama).

Response (200 - OK):
```json
{
  "message": "Succeed read products",
  "products": [
    {
      "id": 1,
      "name": "Cardigan Knit",
      "price": 175000,
      "CategoryId": 1,
      "Category": { "id": 1, "name": "Cardigan" },
      "User": { "id": 1, "username": "admin_nadia" }
    }
  ]
}
```

Error: `500` (server error).

## GET /products/:id

Request parameter: `id` (contoh: `/products/1`).

Response (200 - OK): objek product langsung, termasuk `Category` dan `User` tanpa password.
```json
{
  "id": 1,
  "name": "Cardigan Knit",
  "price": 175000,
  "CategoryId": 1
}
```

Response (404 - Not Found):
```json
{ "message": "NotFound" }
```

## POST /products

Request header: `Authorization: Bearer <access_token>`; `Content-Type: application/json` untuk data berikut.

Request body:
```json
{
  "name": "Cardigan Knit",
  "description": "Berbahan Katun",
  "price": 175000,
  "stock": 10,
  "CategoryId": 1,
  "imgUrl": ""
}
```

Response (201 - Created):
```json
{
  "message": "Succeed create product",
  "product": {
    "id": 1,
    "name": "Cardigan Knit",
    "price": 175000,
    "stock": 10,
    "CategoryId": 1,
    "AuthorId": 1
  }
}
```

Error: `400` (validasi), `401` (token tidak valid), `500` (server error).

## PUT /products/:id

Request header: `Authorization: Bearer <access_token>`; `Content-Type: application/json`.
Request parameter: `id` (contoh: `/products/1`).

Request body:
```json
{
  "name": "Cardigan Updated",
  "description": "Berbahan Katun Premium",
  "price": 200000,
  "stock": 15,
  "CategoryId": 1
}
```

Response (200 - OK):
```json
{
  "message": "Succeed update products",
  "product": {
    "id": 1,
    "name": "Cardigan Updated",
    "price": 200000,
    "stock": 15,
    "CategoryId": 1
  }
}
```

Error: `400` (validasi), `401` (token tidak valid), `403` (tidak punya akses), `404` (produk tidak ada), `500` (server error).

## PATCH /products/:id

Request header: `Authorization: Bearer <access_token>`; `Content-Type: multipart/form-data`.

Request parameter: `id` (contoh: `/products/1`).

Request body (form-data): `image` (File).

Response (200 - OK):
```json
{ "message": "Image Product success to updated" }
```

Error: `400` (file tidak ada / upload gagal), `401`, `403`, `404`, `500`.

## DELETE /products/:id

Request header: `Authorization: Bearer <access_token>`.
Request parameter: `id` (contoh: `/products/1`).
Hanya admin yang dapat menghapus produk.

Response (200 - OK):
```json
{ "message": "Product success to delete" }
```

Error: `401` (token tidak valid), `403` (bukan admin), `404` (produk tidak ada), `500` (server error).

## GET /categories

Response (200 - OK): array kategori langsung.
```json
[
  { "id": 1, "name": "Cardigan" },
  { "id": 2, "name": "Dress" }
]
```

Error: `500` (server error).

## POST /categories

Request header: `Content-Type: application/json`.

Request body:
```json
{ "name": "Cardigan" }
```

Response (201 - Created): objek category langsung.
```json
{ "id": 1, "name": "Cardigan" }
```

Error: `400` (validasi), `500` (server error).

## PUT /categories/:id

Request header: `Content-Type: application/json`.
Request parameter: `id` (contoh: `/categories/1`).

Request body:
```json
{ "name": "Cardigan Premium" }
```

Response (200 - OK): objek category langsung.
```json
{ "id": 1, "name": "Cardigan Premium" }
```

Error: `400` (validasi), `404` (category tidak ditemukan), `500` (server error).

## DELETE /categories/:id

Request parameter: `id` (contoh: `/categories/1`).

Response (200 - OK):
```json
{
  "message": "Category success to delete"
}
```

Response (404 - Not Found):
```json
{
  "message": "Data not found"
}
```

Error: `500` (server error).

## GET /pub/products

Query parameter (opsional):
- `search`: cari berdasarkan nama (`?search=cardigan`)
- `sort`: `ASC` / `DESC` (default `DESC`)
- `filter`: ID kategori (`?filter=1`)
- `page`: nomor halaman (`?page=2`), maksimal 10 produk per halaman

Response (200 - OK):
```json
{
  "message": "Succeed read public products",
  "products": [
    { "id": 1, "name": "Cardigan Knit", "price": 175000, "CategoryId": 1 }
  ]
}
```

Error: `400` (sort/filter/page tidak valid), `500` (server error).

## GET /pub/products/:id

Request parameter: `id` (contoh: `/pub/products/1`).

Response (200 - OK):
```json
{
  "message": "Succeed read public product",
  "product": {
    "id": 1,
    "name": "Cardigan Knit",
    "price": 175000,
    "CategoryId": 1
  }
}
```

Response (404 - Not Found):
```json
{ "message": "Data not found" }
```

## GET /pub/categories

Response (200 - OK):
```json
{
  "message": "Succeed read public categories",
  "categories": [
    { "id": 1, "name": "Cardigan" }
  ]
}
```

Error: `500` (server error).

> Objek produk/kategori di atas adalah contoh ringkas. Respons aktual dapat memuat field lain dari model.
