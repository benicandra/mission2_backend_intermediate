# Proyek Back-End: REST API "EduCourse App" dengan Node.js

Proyek ini adalah implementasi REST API sederhana dari awal (scratch) menggunakan **Node.js**, **Express.js**, dan **MySQL**. API ini mengelola data kursus (courses) untuk aplikasi fiktif "EduCourse App".

Proyek ini merupakan bagian dari **"Mission 2: Building API Testing project from scratch"** yang bertujuan untuk memahami alur kerja fundamental seorang Back-End Developer dalam membangun aplikasi sisi server.

## 🚀 Misi Objektif

Tujuan dari proyek ini adalah untuk memahami cara kerja seorang Back-End Developer dalam membuat aplikasi jaringan dan server-side secara real-time. Proyek ini dikembangkan dengan menggunakan framework Node.js untuk membangun REST API yang fungsional.

## 🛠️ Teknologi yang Digunakan

* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MySQL
* **Testing:** Postman
* **Library:** `mysql2`

## 💡 Skill Set yang Diperoleh

Melalui proyek ini, keterampilan yang diasah meliputi:
* Pemahaman fundamental Node.JS dan Javascript.
* Implementasi DML SQL (Select, Update, Delete & Insert).
* Pembuatan REST API sederhana menggunakan Node.JS dan Express.js (POST, GET, PATCH, DELETE).

## Tahapan Proyek

Proyek ini dibangun melalui empat langkah utama:

### 1. Koneksi ke Database
* Menginstal *library* yang dibutuhkan (`mysql2`) untuk menghubungkan Node.js ke database.
* Melakukan konfigurasi koneksi database (host, user, password, port, dan database name).

### 2. Implementasi DML (Data Manipulation Language)
* Membuat *service layer* (lapisan servis) untuk enkapsulasi query SQL.
* **SELECT**: Service untuk mengambil semua data (`SELECT *`) dan data spesifik berdasarkan `id`.
* **INSERT**: Service untuk menambahkan data baru.
* **UPDATE**: Service untuk mengubah data spesifik berdasarkan `id`.
* **DELETE**: Service untuk menghapus data spesifik berdasarkan `id`.

### 3. Implementasi REST API
* Membangun *routing layer* (lapisan rute) menggunakan Express.js.
* Membuat endpoint untuk setiap *service* DML yang telah dibuat, sesuai dengan standar RESTful.

### 4. Testing
* Melakukan pengujian fungsional pada setiap endpoint API menggunakan Postman untuk memvalidasi fungsionalitas **CRUD** (Create, Read, Update, Delete).
