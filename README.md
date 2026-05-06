# Node.js + PostgreSQL + Swagger + JWT REST API

Bu proje sıfırdan hazırlanmış, lokal ortamda ayağa kaldırıp test edebileceğin örnek bir REST servisidir.

Bu revizyonda temel CRUD yapısını büyüttüm ve üç kritik katmanı ekledim:
- JWT authentication
- repository/service/controller ayrımı
- migration desteği

Böylece sadece örnek endpoint değil, gerçek projeye taşınabilir bir iskelet elde edersin.

---

## 1) Teknoloji yığını

- Node.js
- Express
- PostgreSQL
- pg
- Swagger UI
- swagger-jsdoc
- jsonwebtoken
- bcryptjs
- node-pg-migrate
- dotenv
- nodemon

---

## 2) Proje yapısı

```bash
node-postgres-swagger-api/
│
├── docker-compose.yml
├── package.json
├── .env.example
├── README.md
├── migrations/
│   └── 1713000000000_init-schema.js
├── scripts/
│   └── seed-admin.js
└── src/
    ├── app.js
    ├── server.js
    ├── config/
    │   └── db.js
    ├── controllers/
    │   ├── auth.controller.js
    │   └── products.controller.js
    ├── docs/
    │   └── swagger.js
    ├── middlewares/
    │   ├── authMiddleware.js
    │   └── errorHandler.js
    ├── repositories/
    │   ├── products.repository.js
    │   └── users.repository.js
    ├── routes/
    │   ├── auth.routes.js
    │   └── products.routes.js
    ├── services/
    │   ├── auth.service.js
    │   └── products.service.js
    └── utils/
        ├── ApiError.js
        ├── asyncHandler.js
        └── validators.js
```

---

## 3) Ön koşullar

Makinede şunlar kurulu olmalı:
- Node.js 20.11+
- npm
- Docker Desktop

> Not: `node-pg-migrate` güncel dokümantasyonda Node.js 20.11+ ve PostgreSQL 13+ öneriyor. Bu yüzden proje standardını buraya çektim.

---

## 4) Projeyi ayağa kaldırma sırası

### 4.1 PostgreSQL container'ını başlat

```bash
docker compose up -d
```

Container sağlık durumunu kontrol et:

```bash
docker ps
```

### 4.2 Ortam dosyasını oluştur

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Linux/macOS:

```bash
cp .env.example .env
```

### 4.3 Paketleri yükle

```bash
npm install
```

### 4.4 Migration'ları çalıştır

```bash
npm run migrate:up
```

Bu adım şunları yapar:
- `users` tablosunu oluşturur
- `products` tablosunu oluşturur
- örnek ürün kayıtlarını ekler

### 4.5 Admin kullanıcı oluştur

```bash
npm run seed:admin
```

Varsayılan admin bilgileri:
- email: `admin@example.com`
- password: `Admin123!`

### 4.6 Uygulamayı çalıştır

```bash
npm run dev
```

Normal mod:

```bash
npm start
```

Başarılı açılırsa şu adresler aktif olur:
- API: `http://localhost:3000`
- Swagger UI: `http://localhost:3000/api-docs`
- Health Check: `http://localhost:3000/health`

---

## 5) Neden bu yapı daha doğru?

İlk sürümde controller içinde doğrudan DB erişimi vardı. Bu küçük örneklerde çalışır ama büyüyen projede hızla dağılır.

Bu sürümde akış net şekilde ayrıldı:

- **route**: endpoint tanımı
- **controller**: request/response yönetimi
- **service**: iş kuralları
- **repository**: veri erişimi
- **middleware**: auth ve hata yönetimi

Bu ayrım sayesinde:
- kod okunabilirliği artar
- test yazmak kolaylaşır
- business logic controller içine gömülmez
- veri erişimi merkezi hale gelir

---

## 6) Endpoint listesi

### Genel

```http
GET /health
GET /api/products
GET /api/products/:id
```

### Auth

```http
POST /api/auth/register
POST /api/auth/login
GET /api/auth/profile
```

### Korumalı product işlemleri

```http
POST /api/products
PUT /api/products/:id
DELETE /api/products/:id
```

Bu üç endpoint JWT token ister.

---

## 7) Swagger üzerinden test akışı

### Adım 1: Login ol

`POST /api/auth/login`

Body:

```json
{
  "email": "admin@example.com",
  "password": "Admin123!"
}
```

Dönen cevaptaki `accessToken` değerini al.

### Adım 2: Swagger'da Authorize'a bas

Swagger ekranında sağ üstte **Authorize** butonu vardır.

Şunu yapıştır:

```text
Bearer <TOKEN>
```

### Adım 3: Korumalı endpoint'i çağır

Örnek:

```http
POST /api/products
```

Body:

```json
{
  "name": "Webcam",
  "price": 1750.5,
  "stock": 8
}
```

---

## 8) cURL ile test

### Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"Admin123!"}'
```

### Tüm ürünleri getir

```bash
curl http://localhost:3000/api/products
```

### Profil getir

```bash
curl http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer TOKEN_BURAYA"
```

### Ürün ekle

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN_BURAYA" \
  -d '{"name":"Webcam","price":1750.50,"stock":8}'
```

---

## 9) Migration komutları

Yeni migration dosyası oluştur:

```bash
npm run migrate:create add-orders-table
```

Tüm migration'ları uygula:

```bash
npm run migrate:up
```

Son migration'ı geri al:

```bash
npm run migrate:down
```

---

## 10) Kod tasarım kararları

### JWT neden eklendi?
Gerçek REST servislerinin çoğunda public ve protected endpoint ayrımı vardır. Bu yüzden en azından temel bir bearer token akışı gerekliydi.

### bcryptjs neden kullanıldı?
Native derleme gerektirmeden parola hashlemek için pratik bir çözümdür. Lokal kurulumda sürtünmeyi azaltır.

### node-pg-migrate neden eklendi?
`sql/init.sql` ile tek seferlik kurulum yapılabilir ama versiyonlu şema yönetimi yapılamaz. Gerçek projede migration şarttır.

### repository/service ayrımı neden önemli?
Kod tabanı büyüdüğünde controller içinde SQL ve business logic karışması sürdürülemez hale gelir. Bu yapı o problemi baştan engeller.

---

## 11) Sık hata senaryoları

### 1. `password authentication failed`
`.env` içindeki DB bilgileri ile `docker-compose.yml` içindeki bilgiler aynı olmalı.

### 2. `relation "users" does not exist`
Migration çalışmamıştır.

Çözüm:

```bash
npm run migrate:up
```

### 3. `invalid signature` veya `jwt malformed`
Swagger'a veya header'a token yanlış yapıştırılmıştır.

Doğru format:

```text
Bearer eyJhbGciOi...
```

### 4. `port 5432 already in use`
Docker port mapping'i değiştir:

```yaml
ports:
  - "5433:5432"
```

Sonra `.env` içinde şunu değiştir:

```env
DB_PORT=5433
DATABASE_URL=postgres://postgres:postgres@localhost:5433/sample_api_db
```

### 5. Migration tablosu zaten var ama schema yok gibi davranıyor
Volume eski kalmış olabilir.

Sıfırlamak için:

```bash
docker compose down -v
```

Sonra tekrar:

```bash
docker compose up -d
npm install
npm run migrate:up
npm run seed:admin
npm run dev
```

---

## 12) Bundan sonra ne eklenmeli?

Bir sonraki profesyonel seviye adımlar bunlar:
- refresh token yapısı
- role-based authorization
- request validation için `zod` veya `joi`
- unit/integration test için `jest` + `supertest`
- logging için `pino`
- lint + format için `eslint` + `prettier`
- config schema doğrulaması
- transaction yönetimi
- pagination / filtering / sorting
- OpenAPI response örneklerini genişletme

---

## 13) Hızlı özet

Bu proje artık sadece demo CRUD değil.

Elinde şu an:
- PostgreSQL bağlı çalışan REST servis
- Swagger dokümantasyonu
- JWT login akışı
- korumalı endpoint'ler
- migration altyapısı
- katmanlı, büyütülebilir klasör yapısı

var.

Bu haliyle lokal geliştirme, demo, PoC ve küçük/orta ölçekli servis başlangıcı için doğru taban olur.
