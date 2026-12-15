# API Documentation

## Base URL
http://localhost:3000

## Header Umum
Content-Type: application/json

## Register user

Endpoint: `/register`

Method: `POST`

Request Body:

```json
{
  "username": "string",
  "email": "string",
  "password": "string",
  "phoneNumber": "string",
  "address": "string"
}
```

Example Response:

Response Success: `201 Created`

```json
{
  "id": 1,
  "username": "string",
  "email": "string",
  "role": "Staff"
}
```
Response Error: `400` (validasi gagal / email sudah terdaftar), `500` (kesalahan server)

## Login user

Endpoint: `/login`

Method: `POST`

Request Body:

```json
{
  "email": "string",
  "password": "string"
}
```

Example Response:

Response Success: `201 Created`

```json
{
  "access_token": "string"
}
```
Response Error: `400` (validasi gagal / email sudah terdaftar), `500` (kesalahan server)

## Create Product

Endpoint: `/products`

Method: `POST`

Request Body:

```json
{
  "name": "string",
  "description": "string",
  "price": 0,
  "stock": 0,
  "imgUrl": "string",
  "categoryId": 0,
  "authorId": 0
}
```

Example Response:

Response Success: `201 Created`

Response Error: `400` (validasi gagal / foreign key tidak valid), `500` (kesalahan server)

## Create Category

Endpoint: `/categories`

Method: `POST`

Request Body:

```json
{
  "name": "string"
}
```

Example Response:

Response Success: `201 Created`

Response Error: `400` (validasi gagal), `500` (kesalahan server)

## Read

### 1. get All Products (Include User Tanpa Password)

Endpoint: `/products`

Method: `GET`

Example Response:

Response Success `(200 OK)` : array of objects product beserta User (tanpa field `password`) dan `Category`

Response Error: `500` (kesalahan server)

### 2. get Products by Id

Endpoint: `/products/:id`

Method: `GET`

req.params : `id` (integer, wajib -- contoh: `/products/1`)

Example Response:

Response Success `(200 OK)`: Object product sesuai `id`

Response Error: `500` (kesalahan server)

### 3. get All Categories

Endpoint: `/categories`

Method: `GET`

Example Response:

Response Success `(200 OK)`: Array of objects category

Response Error: `500` (kesalahan server)

### 4. Get All Products (Public Site)

Endpoint: `/pub/products`

Method: `GET`

Example Response:

Response Success `(200 OK)`: Array of objects category

Response Error: `500` (kesalahan server)

### 4. Get Product By ID (Public Site)

Endpoint: `/pub/products/:id`

Method: `GET`

req.params: `id` (integer, wajib -- contoh: `/pub/products/1`)
Example Response:

Response Success `(200 OK)`: Array of objects category

Response Error: `404` (product tidak ditemukan), `500` (kesalahan server)

## Edit
### 1. Update Product By ID
Endpoint: `/products/:id`

Method: `PUT`

Request Body:

```json
{
  "name": "string",
  "description": "string",
  "price": 0,
  "stock": 0,
  "imgUrl": "string",
  "categoryId": 0,
  "authorId": 0
}
```

Example Response:

Response Success (`200 OK`): Object product yang sudah diupdate

Response Error: `400` (validasi gagal), `404`(product tidak ditemukan) `500` (kesalahan server)

### 2. Update Category By Id
Endpoint: `/categories/:id`

Method: `PUT`

Request Body:

```json
{
  "name": "string"
}
```

Example Response:

Response Success (`200 OK`): Object category yang sudah diupdate

Response Error: `400` (validasi gagal), `404`(category tidak ditemukan) `500` (kesalahan server)

## Delete
### 1. Delete Product By Id
Endpoint: `/products/:id`

Method: `DELETE`

Request Params: `id` (integer, wajib -- contoh: `/products/1`)

Example Response:

Response Success (`200 OK`):

```json
{
  "message": "Product success to delete"
}
```

Response Error: `404`(product tidak ditemukan) `500` (kesalahan server)

### 2. Delete Category By Id
Endpoint: `/categories/:id`

Method: `DELETE`

Request Params: `id` (integer, wajib -- contoh: `/categories/1`)

Example Response:

Response Success (`200 OK`):

```json
{
  "message": "Category success to delete"
}
```

Response Error: `404`(product tidak ditemukan) `500` (kesalahan server)