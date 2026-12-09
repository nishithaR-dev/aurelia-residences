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
- Interactive 3D room tours.
- Booking form for private visits.
- Backend API for booking submissions.
- Email notifications to the property team using Resend API.
- Form validation and booking submission feedback.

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
- Resend API

## Project Structure

```text
aurelia-residences/
├── frontend/
│   ├── app/
│   │   └── components/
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

Create a `.env` file inside the backend folder with:

```env
PORT=3001
RESEND_API_KEY=your_resend_api_key
RECEIVER_EMAIL=your_email@example.com
FRONTEND_URL=http://localhost:3000
```

Start the backend:

```bash
bun run index.ts
```

Backend runs at: http://localhost:3001

## Booking Email Configuration

The booking form submits visitor enquiries to the backend API.

The backend validates the submitted details and uses the Resend API to send booking notifications to the configured property team email address.

The current Resend test sender supports delivery only to a verified email address. Sending confirmation emails to arbitrary visitor email addresses requires a verified sending domain and additional email configuration.

Never upload your `.env` file or API credentials to GitHub.

## Deployment

- **Frontend:** Vercel
- **Backend:** Railway

## Live Project

**Live Website:** https://aurelia-residences-umber.vercel.app/

**GitHub Repository:** https://github.com/nishithaR-dev/aurelia-residences

## Author

**Nishitha Rachapudi**

GitHub: https://github.com/nishithaR-dev
