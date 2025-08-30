# 🔐 PassMan – MERN Stack Password Manager

A **minimal & secure password manager** built with the **MERN stack** (MongoDB, Express, React, Node.js).  
PassMan allows you to **save, manage, edit, and delete passwords** with a clean, responsive UI.

---

## 🚀 Features

- 🌐 Save website URL, username, and password
- 👁️ Toggle password visibility
- 📋 One-click copy for site, username, or password
- 📝 Edit & update existing entries
- ❌ Delete entries
- 🔑 Secure and persistent storage in MongoDB
- ⚡ Responsive UI built with **Tailwind CSS**
- 🔔 Toast notifications with **react-toastify**

---

## 🛠️ Tech Stack

### Frontend
- React.js (with Hooks & useEffect)
- Tailwind CSS
- React Icons
- React Toastify

### Backend
- Node.js
- Express.js
- MongoDB (Native driver)

---

## 📂 Project Structure

```
PassMan/
│── backend/           # Express + MongoDB server
│   ├── index.js       # Main server file
│   ├── .env           # MongoDB URI & configs
│── frontend/          # React app
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/Manager.jsx
│   │   └── ...
│   ├── package.json
│── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/passman.git
cd passman
```

### 2️⃣ Backend Setup
```bash
cd backend
npm install
```

- Create a `.env` file in `backend/`:
```env
MONGO_URI=mongodb://localhost:27017/passman
PORT=8080
```

- Start backend server:
```bash
npm start
```
Server runs at: `http://localhost:8080`

---

### 3️⃣ Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at: `http://localhost:5173`

---

## 📌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/`      | Get all saved passwords |
| POST   | `/`      | Add a new password |
| DELETE | `/`      | Delete a password by ID |

---

## 🔮 Future Improvements
- 🔐 User authentication (JWT / OAuth)
- 📲 Mobile responsive design
- 🕵️‍♂️ Password encryption before saving to DB
- 🌎 Deploy on Vercel + Render/Mongo Atlas

---

## 🤝 Contributing
Contributions, issues, and feature requests are welcome!  
Feel free to open an issue or submit a PR.

---

## 📜 License
This project open source feel free to contribute.

---

### 👨‍💻 Author
Built with ❤️ by **Yaqoob Deve**
