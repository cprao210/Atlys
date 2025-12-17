# Foo-rum - Atlys Frontend Hiring Task

A modern social media feed application built with React, TypeScript, and TailwindCSS.

## Features

- **Feed Page**: Landing page with post editor and feed display
- **Authentication**: Sign In and Sign Up pages with modal support
- **Post Creation**: Create and publish posts with emoji selection
- **Interactive Feed**: View posts with like, comment, and share buttons
- **Responsive Design**: Clean, modern UI matching the provided design

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **TailwindCSS** - Styling
- **React Router** - Navigation
- **Vite** - Build tool

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Test Accounts

The following test accounts are pre-configured:

- **Email**: `demo@example.com` / **Password**: `password123`
- **Email**: `test@user.com` / **Password**: `testpass`

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Header.tsx
│   ├── Modal.tsx
│   ├── SignInModal.tsx
│   ├── SignUpModal.tsx
│   ├── AuthModal.tsx
│   ├── PostEditor.tsx
│   └── PostCard.tsx
├── pages/           # Page components
│   ├── Feed.tsx
│   ├── SignIn.tsx
│   └── SignUp.tsx
├── context/         # React Context providers
│   ├── AuthContext.tsx
│   └── PostContext.tsx
├── types/           # TypeScript type definitions
│   └── index.ts
├── App.tsx          # Main app component
├── main.tsx         # Entry point
└── index.css        # Global styles
```

## Features Implementation

### Authentication Flow
- Users can sign in/sign up from dedicated pages or modals
- Unauthenticated users are prompted to sign in when interacting with feed
- Authentication state is persisted in localStorage
- Test accounts are hardcoded for easy testing

### Feed Page
- Post editor with emoji picker (only input and publish work)
- Other toolbar buttons show "function not implemented" alert
- New posts appear at the top of the feed
- Existing posts show interactive buttons (alerts on click)

### Animations
- Fade-in animations for modals
- Slide-up animations for new posts
- Scale-in animations for emoji picker
- Smooth hover transitions throughout

## Notes

- No backend/API implementation - all data stored in localStorage
- Minimal dependencies - only React Router added for navigation
- Fully typed with TypeScript
- Responsive and accessible design


