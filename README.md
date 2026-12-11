# ESSENZA – Personal Beauty & Accessories Organizer

## About the Project

ESSENZA is a personal beauty and accessories organizer that helps users manage their beauty products and accessories, explore and save outfits, and check the ingredients of beauty products in one place.

It simplifies product tracking, calendar integration, outfit organization, and interactive analysis and PDF report generation through a user-friendly web application.

## Features

### 1. Landing Page
- Introduction to ESSENZA.
- Navigation to different sections of the application.

### 2. User Authentication
- User registration and login.
- User-specific data management using JSON Server.

### 3. Ingredient Checker
- Search for beauty products.
- View product details and ingredient lists.
- Uses the Open Beauty Facts API.

### 4. Dashboard
- Overview of the user's collection.

### 5. Beauty Products
- Add, view, edit and delete beauty products.
- Upload product images.
- Search and filter products.
- Manage favourites and frequently used products.
- Track purchase and expiry dates.
- Calendar integration.
- Export and Analysis page with interactive charts, statistics and PDF report generation.

### 6. Accessories
- Add, view, edit and delete accessories.
- Upload accessory images.
- Search and filter accessories.
- Manage favourites and frequently used accessories.
- Track purchase and warranty dates.
- Calendar integration.
- Export and Analysis page with interactive charts, statistics and PDF report generation.

### 7. Outfit Organizer
- Upload outfit images.
- Create and save outfits.
- View and manage saved outfits.

## Technologies Used

### Frontend
- React JS
- JavaScript
- HTML5
- CSS3
- Tailwind CSS
- Material UI
- Flowbite React

### Backend
- JSON Server
- Axios

### Libraries
- React Router DOM
- Recharts
- MUI X Scheduler
- GSAP
- AOS (Animate On Scroll)
- html2canvas
- jsPDF

### External Services
- Cloudinary – Image Upload and Storage
- Open Beauty Facts API – Beauty Product Information

## Project Folder Structure

```text
IP/
│
├── essenza/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
│
└── server/
    ├── db.json
    ├── index.js
    ├── package.json
    └── package-lock.json
```

## Installation and Setup

### Prerequisites
- Node.js
- npm

### 1. Start the Backend Server

Open a terminal in the main `IP` folder and run:

```bash
cd server
npm install
npx json-server db.json
```

The backend will run at:

```text
http://localhost:3000
```

### 2. Start the Frontend Application

Open another terminal in the main `IP` folder and run:

```bash
cd essenza
npm install
npm run dev
```

Open the local URL displayed in the terminal to access ESSENZA.

## Database

The application uses JSON Server with `db.json` to store application data.

The database contains the following resources:

- users
- beautyProducts
- accessories
- outfits

## Image Storage

Cloudinary is used to upload and store beauty product, accessory and outfit images. The resulting image URLs are stored in the JSON Server database.

## Screenshots

### 1. Landing Page
![Landing Page](screenshots/landing-page.png)

### 2. Login Page
![Login Page](screenshots/login.png)

### 3. Register Page
![Register Page](screenshots/register.png)

### 4. Dashboard
![Dashboard](screenshots/dashboard.png)

### 5. Ingredient Checker
![Ingredient Checker](screenshots/ingredient-checker.png)
![Ingredient](screenshots/ingredient.png)

### 6. Beauty Products
![Beauty Products](screenshots/beauty-products.png)

### 7. Beauty Calendar
![Beauty Calendar](screenshots/beauty-calendar.png)

### 8. Beauty Favourite
![Beauty Favourite](screenshots/fav.png)

### 8. Beauty Frequently
![Beauty Freq](screenshots/freq.png)

### 10. Beauty Export and Analysis
![Beauty Export and Analysis](screenshots/beauty-export.png)

### 11. Accessories
![Accessories](screenshots/accessories.png)

### 12. Outfit Organizer
![Outfit Organizer](screenshots/outfits.png)

## Author

**Ann Rose John**