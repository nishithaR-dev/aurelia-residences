# AURELIA RESIDENCES

An interactive 3D luxury real estate website built with Next.js, Three.js, React Three Fiber, Bun, and Elysia.

## Project Overview

Aurelia Residences provides an immersive property exploration experience where visitors can explore a 3D building, select floors, view apartments, explore room interiors, and request private visits.

## Features

- Interactive 3D twin-tower building.
- Orbit controls to explore the architecture.
- Interactive floor selection.
- Apartment listings with property details.
- Apartment floor plan previews.
- 360-degree interactive room tours.
- Booking form for private visits.
- Backend API for booking submissions.
- Email notifications to the property team.
- Automatic booking confirmation emails to customers.

## Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- Three.js
- React Three Fiber
- React Three Drei
- Tailwind CSS

### Backend
- Bun
- Elysia
- Nodemailer
- Gmail SMTP

## Project Structure

```text
aurelia-residences/
├── frontend/
│   ├── app/
│   └── package.json
├── backend/
│   ├── index.ts
│   └── package.json
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Bun
- Git

### 1. Clone the repository

```bash
git clone https://github.com/nishithaR-dev/aurelia-residences.git
cd aurelia-residences
```

### 2. Start the frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: http://localhost:3000

### 3. Start the backend

Open another terminal from the project root.

```bash
cd backend
bun install
```

Create a `.env` file inside the backend folder:

```env
SMTP_USER=your_gmail@gmail.com
SMTP_PASSWORD=your_google_app_password
RECEIVER_EMAIL=your_gmail@gmail.com
```

Start the backend:

```bash
bun run index.ts
```

Backend runs at: http://localhost:3001

## Booking Email Configuration

The booking form sends customer enquiries to the configured property email address.

Customers also receive an automatic confirmation email.

Gmail SMTP requires a Google App Password.

Never upload your `.env` file or email credentials to GitHub.

## Author

**Nishitha Rachapudi**

GitHub: https://github.com/nishithaR-dev
