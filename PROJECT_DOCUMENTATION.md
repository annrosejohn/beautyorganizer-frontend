# ESSENZA
## Personal Beauty & Accessories Organizer

**Project Documentation**

**Developed by:** Ann Rose John  
**Project Type:** React JS Web Application  
**Frontend:** React JS  
**Backend:** JSON Server  
**Database:** JSON Server (`db.json`)

---

# 1. Introduction

ESSENZA is a personal beauty and accessories organizer developed using React JS. The application helps users manage their beauty products and accessories, organize outfits, track important product dates, and check the ingredients of beauty products.

Managing beauty products and accessories manually can make it difficult to remember purchase dates, expiry dates, warranty dates, and product details. ESSENZA provides a centralized platform where users can organize and access this information.

The application also includes an ingredient checker, calendar integration, interactive charts, and PDF report generation to make product management easier.

# 2. Problem Statement

People often own multiple beauty products and accessories but may find it difficult to keep track of their collections, purchase information, expiry dates, and warranty details.

Some common problems include:

- Difficulty organizing beauty products and accessories.
- Forgetting product expiry dates and warranty dates.
- Difficulty identifying frequently used and favourite products.
- Lack of a centralized place to organize outfits.
- Difficulty checking beauty product ingredients.
- Lack of visual summaries and reports about personal collections.

ESSENZA aims to address these problems through a user-friendly web application.

# 3. Project Objectives

The main objectives of ESSENZA are:

1. To develop a web application for managing beauty products and accessories.
2. To provide user registration and login functionality.
3. To implement CRUD operations for managing products and accessories.
4. To allow users to upload and store product images.
5. To provide search and filtering functionality.
6. To track purchase, expiry, and warranty dates through calendar integration.
7. To allow users to organize and save outfits.
8. To provide an ingredient checker using an external API.
9. To display collection statistics through interactive charts.
10. To generate downloadable PDF reports.

# 4. Project Scope

ESSENZA is designed as a personal organizer with the following major modules:

- User Authentication
- Landing Page
- Dashboard
- Beauty Product Management
- Accessories Management
- Outfit Organizer
- Ingredient Checker
- Calendar Integration
- Favourites and Frequently Used Products
- Export and Analysis

The application provides user-specific data management so that users can access their own beauty products, accessories, and saved outfits.

# 5. Technologies Used

## 5.1 Frontend Technologies

| Technology | Purpose |
|---|---|
| React JS | Building the user interface |
| JavaScript | Application functionality |
| HTML5 | Web page structure |
| CSS3 | Styling |
| Tailwind CSS | Utility-based styling |
| Material UI | UI components and icons |
| Flowbite React | UI components |

## 5.2 Backend Technologies

| Technology | Purpose |
|---|---|
| JSON Server | REST API and data management |
| Axios | Sending HTTP requests |

## 5.3 Libraries

| Library | Purpose |
|---|---|
| React Router DOM | Page navigation and routing |
| Recharts | Interactive charts |
| MUI X Scheduler | Calendar integration |
| GSAP | Animations |
| AOS | Scroll animations |
| html2canvas | Capturing report content |
| jsPDF | Generating PDF reports |

## 5.4 External Services

**Cloudinary**

Cloudinary is used to upload and store beauty product, accessory, and outfit images. The resulting image URLs are stored in the JSON Server database.

**Open Beauty Facts API**

The Open Beauty Facts API is used by the Ingredient Checker to search for beauty products and retrieve product information and ingredient lists.

# 6. System Architecture

ESSENZA follows a frontend and backend architecture.

### Frontend

The frontend is developed using React JS. It handles the user interface, navigation, forms, product management, calendars, charts, and report generation.

### Backend

JSON Server provides REST API endpoints for storing and retrieving application data.

### Database

The `db.json` file stores the application data, including user information, beauty products, accessories, and outfits.

### Image Storage

Cloudinary stores uploaded images and provides image URLs. These URLs are saved in the JSON Server database.

### External API

The Ingredient Checker communicates with the Open Beauty Facts API to retrieve beauty product information.

# 7. Modules and Functionalities

## 7.1 Landing Page

The Landing Page introduces the ESSENZA application and provides navigation to its different sections.

It includes the application's introduction and visual content to help users understand its purpose.

## 7.2 User Authentication

The authentication module provides:

- User registration.
- User login.
- User-specific data management.

User information is stored using JSON Server. The application uses the logged-in user's ID to manage their personal products, accessories, and outfits.

## 7.3 Dashboard

The Dashboard provides an overview of the user's collection and acts as a central navigation point for accessing the application's main features.

## 7.4 Beauty Product Management

The Beauty Products module allows users to manage their beauty product collections.

Functionalities include:

- Adding new beauty products.
- Viewing product details.
- Editing existing products.
- Deleting products.
- Uploading product images.
- Searching products.
- Filtering products.
- Managing favourite products.
- Managing frequently used products.
- Tracking purchase dates.
- Tracking expiry dates.
- Viewing product information through the calendar.

Product information includes details such as product name, brand, category, price, purchase date, expiry date, description, image, and user ID.

## 7.5 Accessories Management

The Accessories module allows users to organize and manage their accessories.

Functionalities include:

- Adding accessories.
- Viewing accessory details.
- Editing accessories.
- Deleting accessories.
- Uploading accessory images.
- Searching and filtering accessories.
- Managing favourite accessories.
- Managing frequently used accessories.
- Tracking purchase dates.
- Tracking warranty dates.
- Viewing accessory information through the calendar.

Accessory information includes accessory name, brand, category, price, purchase date, warranty date, description, image, and user ID.

## 7.6 Outfit Organizer

The Outfit Organizer allows users to create and save outfit combinations.

Functionalities include:

- Uploading outfit images.
- Selecting top and bottom images.
- Creating outfit combinations.
- Entering an outfit name.
- Saving outfits.
- Viewing saved outfits.
- Managing saved outfits.

Outfit information, including outfit name, image URLs, and user ID, is stored using JSON Server.

## 7.7 Ingredient Checker

The Ingredient Checker helps users search for beauty products and view their ingredient information.

Functionalities include:

- Searching for beauty products.
- Viewing product details.
- Displaying product images and brand information when available.
- Viewing ingredient lists.

The module uses the Open Beauty Facts API to retrieve product information.

## 7.8 Calendar Integration

Calendar integration helps users keep track of important product-related dates.

ESSENZA provides separate calendars for beauty products and accessories.

**Beauty Products Calendar**

- Displays product purchase dates.
- Displays product expiry dates.

**Accessories Calendar**

- Displays accessory purchase dates.
- Displays accessory warranty dates.

The calendar functionality is implemented using MUI X Scheduler.

## 7.9 Favourites and Frequently Used

The application allows users to mark their beauty products and accessories as favourites and frequently used.

This helps users identify and access their preferred and regularly used items easily.

## 7.10 Export and Analysis

The Export and Analysis modules provide visual summaries of the user's collections.

Functionalities include:

- Displaying collection statistics.
- Showing product category information through charts.
- Displaying usage information through charts.
- Generating PDF reports.

Recharts is used to display interactive charts. html2canvas and jsPDF are used to capture report content and generate downloadable PDF files.

# 8. Database Structure

ESSENZA uses JSON Server with a `db.json` file to store application information.

The database contains the following main resources:

| Resource | Description |
|---|---|
| users | Stores user registration information |
| beautyProducts | Stores beauty product information |
| accessories | Stores accessory information |
| outfits | Stores saved outfit information |

### 8.1 Users

The users resource stores user information used for registration and login.

### 8.2 Beauty Products

The beautyProducts resource stores beauty product details, including:

- Product name
- Brand name
- Category
- Price
- Purchase date
- Expiry date
- Description
- Image URL
- User ID
- Favourite status
- Frequently used status

### 8.3 Accessories

The accessories resource stores accessory details, including:

- Accessory name
- Brand name
- Category
- Price
- Purchase date
- Warranty date
- Description
- Image URL
- User ID
- Favourite status
- Frequently used status

### 8.4 Outfits

The outfits resource stores saved outfit information, including:

- Outfit name
- Top image URL
- Bottom image URL
- User ID

# 9. API Integration

## 9.1 JSON Server

JSON Server is used as the backend for storing and managing application data.

Axios is used to communicate with the backend through HTTP requests.

The application uses API operations for:

- Creating records.
- Retrieving records.
- Updating records.
- Deleting records.

The backend API runs locally at:

`http://localhost:3000`

## 9.2 Cloudinary Integration

Cloudinary is used for image uploading and storage.

When a user uploads an image, it is sent to Cloudinary. The returned secure image URL is then stored in the JSON Server database.

## 9.3 Open Beauty Facts API Integration

The Ingredient Checker uses the Open Beauty Facts API to search for beauty products and retrieve product details and ingredient information.

# 10. CRUD Operations

CRUD stands for Create, Read, Update, and Delete.

ESSENZA implements CRUD functionality for beauty products and accessories.

| Operation | Description |
|---|---|
| Create | Add new beauty products and accessories |
| Read | View saved product and accessory information |
| Update | Edit existing product and accessory details |
| Delete | Remove products and accessories |

These operations are performed through API requests using Axios and JSON Server.

# 11. Search and Filtering

The application provides search and filtering functionality to help users find products and accessories easily.

Users can search their collections and filter items based on available product information, including categories, brands, and expiry status where applicable.

# 12. Calendar and Report Generation

The calendar modules display important dates related to beauty products and accessories.

The Export and Analysis modules display collection statistics through charts and provide PDF report generation.

The generated reports help users view their collection information in a summarized format.

# 13. Project Folder Structure

The project contains two main folders: `essenza` and `server`.

```text
IP/
│
├── essenza/
│   ├── public/
│   ├── screenshots/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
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

### Frontend Folder

The `essenza` folder contains the React application, components, pages, assets, API configuration, services, and screenshots.

### Backend Folder

The `server` folder contains the JSON Server configuration and database file.

# 14. Installation and Execution

## 14.1 Prerequisites

The following software is required:

- Node.js
- npm
- Visual Studio Code or another code editor
- Web browser

## 14.2 Backend Setup

Open a terminal in the main project folder and execute:

```bash
cd server
npm install
npx json-server db.json
```

The backend will be available at:

```text
http://localhost:3000
```

## 14.3 Frontend Setup

Open another terminal and execute:

```bash
cd essenza
npm install
npm run dev
```

The Vite development server will display a local URL in the terminal.

Open that URL in a web browser to access the ESSENZA application.

**Note:** Both frontend and backend servers must be running while using the application.

# 15. Testing

The application's main functionalities should be tested to verify that they work correctly.

The following areas are included in functional testing:

- User registration and login.
- Adding, viewing, editing, and deleting beauty products.
- Adding, viewing, editing, and deleting accessories.
- Image uploading.
- Searching and filtering.
- Favourites and frequently used functionality.
- Calendar event display.
- Creating and saving outfits.
- Ingredient searching and product details.
- Interactive chart display.
- PDF report generation.

# 16. Conclusion

ESSENZA is a personal beauty and accessories organizer developed using React JS and JSON Server.

The application brings together product management, accessory organization, outfit creation, ingredient checking, calendar integration, and report generation in one platform.

By combining CRUD operations, external API integration, image uploading, interactive charts, and PDF generation, ESSENZA provides a convenient way for users to organize and manage their personal collections.

The project also demonstrates the practical application of React JS, REST API communication, component-based development, routing, and frontend-backend integration.

---

**Project Name:** ESSENZA – Personal Beauty & Accessories Organizer  
**Developed by:** Ann Rose John