# 🌍 EcoFinds - Sustainable Second-Hand Marketplace

A full-stack web application that revolutionizes the way people buy and sell pre-owned goods, promoting sustainable consumption and reducing waste.

---

## 🌟 Features

### 🔐 Authentication System
- User registration and login with email/password  
- JWT-based authentication  
- Persistent sessions with `localStorage`  
- Protected routes for authenticated users  

### 🛍 Product Management
- Create, read, update, and delete product listings  
- Product attributes: title, description, category, price, and images  
- Category-based filtering and keyword search  
- Detailed product view pages  

### 👤 User Dashboard
- Personal profile management with editable fields  
- View and manage product listings  
- Purchase history tracking  
- Shopping cart functionality  

### 🎨 User Interface
- Responsive design for both desktop and mobile  
- Modern UI with **Tailwind CSS**  
- Intuitive navigation with protected routes  
- Clean, eco-friendly color scheme  

---

## 🚀 Tech Stack

### Frontend
- React - UI framework  
- React Router - Navigation and routing  
- Tailwind CSS - Styling and responsive design  
- Axios - HTTP client for API requests  
- React Context - State management for authentication  

### Backend
- Node.js - Runtime environment  
- Express.js - Web framework  
- JWT - Authentication tokens  
- MongoDB - Database  
- Mongoose - ODM for MongoDB  

---

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)  
- npm or yarn  
- MongoDB database  

### Frontend Setup
```bash
git clone <repository-url>
cd EcoFinds-Sustainable-Second-Hand-Marketplace/client
npm install
Create a .env file in the client directory: env
REACT_APP_API_URL=http://localhost:5000
Start the development server:
npm run dev


Backend Setup
cd ../server
npm install
Create a .env file in the server directory:

env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecofinds
JWT_SECRET=your_jwt_secret_here
Start the backend server:


npm run server
```
---

### 🏗 Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx       # Navigation bar with auth state
│   ├── HeroSection.jsx  # Landing page hero section
│   └── Footer.jsx       # Site footer
├── pages/               # Page components
│   ├── Auth/            # Authentication pages
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── Home.jsx         # Landing page
│   ├── Dashboard.jsx    # User dashboard
│   ├── Feed.jsx         # Product browsing
│   ├── AddProduct.jsx   # Create listing
│   ├── MyListings.jsx   # User's listings
│   ├── ProductDetail.jsx # Single product view
│   ├── Cart.jsx         # Shopping cart
│   └── Purchases.jsx    # Purchase history
├── context/             # React context providers
│   └── AuthContext.jsx  # Authentication state management
├── utils/               # Utility functions
│   └── api.js           # API configuration
└── App.js               # Main app component with routing

```
---
### 🔧 API Endpoints
```
Authentication
POST /api/auth/register - User registration

POST /api/auth/login - User login

PUT /api/users/profile - Update user profile

Products
GET /api/products - Get all products

GET /api/products/:id - Get single product

POST /api/products - Create new product

PUT /api/products/:id - Update product

DELETE /api/products/:id - Delete product

User Operations
GET /api/users/:id/listings - Get user's listings

GET /api/users/:id/purchases - Get user's purchases

POST /api/cart - Add to cart

GET /api/cart - Get cart items
```
---
### 🎯 Usage
- Browse Products: Visit the home page to see featured items or go to /feed

- Create Account: Click "Sign Up" to create a new account

- List Items: Authenticated users can list items for sale from the "Sell" page

- Manage Profile: Update your profile information from the Dashboard

- Make Purchases: Add items to cart and complete purchases
---


### 🎨 UI/UX Features
- Responsive Design: Works seamlessly on desktop, tablet, and mobile devices

- Modern Styling: Clean interface with Tailwind CSS utility classes

- User-Friendly Navigation: Intuitive menu structure with dropdown for user actions

- Loading States: Visual feedback during API requests

- Error Handling: User-friendly error messages

### 🔮 Future Enhancements
- Image upload functionality

- Real-time messaging between buyers and sellers

- Payment integration

- Advanced search and filtering

- Product recommendations

- Social features (likes, shares, follows)

- Email notifications

- Admin dashboard

- Product reviews and ratings

### 🤝 Contributing
- Fork the project

- Create your feature branch (git checkout -b feature/AmazingFeature)

- Commit your changes (git commit -m 'Add some AmazingFeature')

- Push to the branch (git push origin feature/AmazingFeature)

- Open a Pull Request
---

### 📄 License
This project is licensed under the MIT License - see the LICENSE.md file for details.

### 👥 Team
This project was developed as part of a hackathon by:

- Prakhar Aditya

- Shreya Kumari
---

### 🙏 Acknowledgments
React team for the amazing framework

Tailwind CSS for the utility-first CSS framework

All open-source contributors whose packages made this project possible
