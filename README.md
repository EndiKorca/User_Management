Before running this application, make sure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** (comes with Node.js)

You can check your versions by running:
```bash
node --version
npm --version
```

## Getting Started

### 1. Clone or Navigate to the Project

```bash
cd /path/to/UserApp
```

### 2. Install Dependencies

Install all required packages:

```bash
npm install
```

This will install all dependencies listed in `package.json`, including:
- React and React DOM
- TypeScript
- Vite
- Material-UI components
- Redux Toolkit
- React Router

### 3. Start the Development Server

Run the development server:

```bash
npm run dev
```

The application will start and be available at:
- **Local**: http://localhost:5173/
- **Network**: Use `--host` flag to expose to network

### 4. Open in Browser

Open your web browser and navigate to `http://localhost:5173/` to view the application.

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run preview` - Preview the production build locally

## Project Structure

```
UserApp/
├── src/                 # Source code
├── public/              # Static assets
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
├── vite.config.ts       # Vite configuration
└── README.md           # This file
```
