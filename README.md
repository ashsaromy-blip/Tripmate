# ✈️ TripMate – Travel Planning Application

TripMate is a full-stack travel planning application that helps users organize their trips, manage itineraries, track travel expenses, and save their favourite destinations in one place.

## 🌟 Features

- **User Authentication:** Secure registration and login using JWT authentication.
- **Trip Management:** Create, view, update, and delete trips.
- **Itinerary Management:** Add and delete activities for individual trips.
- **Expense Tracker:** Record, manage, and track trip expenses.
- **Favourite Destinations:** Save and manage favourite travel destinations.
- **User-Specific Data:** Each user can access their own trips, expenses, itineraries, and favourites.
- **Protected Routes:** Restrict access to authenticated users.

## 🛠️ Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- React Router DOM
- Vite

**Backend**
- Node.js
- Express.js
- REST APIs
- JWT Authentication
- bcrypt

**Database**
- MongoDB
- Mongoose

**Tools**
- Git and GitHub
- VS Code
- Postman

## 📁 Project Structure

```text
TripMate/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── app.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   └── pages/
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ashsaromy-blip/Tripmate.git
```

```bash
cd Tripmate
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
node app.js
```

Backend runs at `http://localhost:5000`.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## 🔐 Authentication

TripMate uses JSON Web Tokens (JWT) to authenticate users and protect API routes. User-specific data is maintained through authenticated backend requests.

## 🚀 Future Improvements

- Deploy the application online.
- Add destination search and filtering.
- Improve the user interface and experience.
- Add interactive travel maps.
- Introduce additional trip-planning features.

## 👩‍💻 Developer

**Ashlin**

GitHub: [ashsaromy-blip](https://github.com/ashsaromy-blip)

---

⭐ If you find this project interesting, feel free to explore the repository!
