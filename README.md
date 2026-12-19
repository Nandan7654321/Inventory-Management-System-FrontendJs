# Inventory Management System – Frontend

A web-based Inventory Management System built using **React.js and Vite**. It provides an interface to manage products, categories, stock availability and inventory information.

## Tech Stack

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- REST API Integration

## Features

- Product management (Create, Read, Update, Delete)
- Category management
- Product search and filtering
- Stock availability and status tracking
- Inventory dashboard with summary information
- Responsive user interface
- Backend API integration

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone YOUR_FRONTEND_REPOSITORY_URL
```

Navigate to the project:

```bash
cd YOUR_FRONTEND_FOLDER
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Build for Production

```bash
npm run build
```

## Project Structure

```text
src/
├── assets/
├── components/
├── pages/
├── services/
├── App.jsx
└── main.jsx
```

*Note: Adjust the structure above to match the actual source folders.*

## Backend Integration

This frontend communicates with an ASP.NET Core Web API through HTTP requests to retrieve and manage inventory data.

Configure the API base URL if the application uses a Vite environment variable:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Replace the URL with your actual backend address.

## License

This project is developed for inventory management and educational purposes.
