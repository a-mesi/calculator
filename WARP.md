# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a calculator application built with React, TypeScript, and Vite. Currently in early development stage with the default Vite + React template as a starting point.

## Technology Stack

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite 7
- **Package Manager**: npm (using package-lock.json)
- **Linting**: ESLint with TypeScript support and React-specific rules
- **Styling**: CSS with system-ui font stack, dark/light theme support

## Development Commands

### Core Development
```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run linter
npm run lint
```

### Package Management
```bash
# Install all dependencies
npm install

# Add new dependency
npm install <package>

# Add dev dependency
npm install -D <package>
```

## Project Structure

```
src/
├── App.tsx          # Main application component
├── App.css          # Application-specific styles
├── main.tsx         # React application entry point
├── index.css        # Global styles and CSS variables
└── vite-env.d.ts    # Vite TypeScript declarations

public/              # Static assets
├── vite.svg

Root configuration files:
├── vite.config.ts           # Vite build configuration
├── tsconfig.json           # TypeScript project references
├── tsconfig.app.json       # App-specific TypeScript config
├── tsconfig.node.json      # Node-specific TypeScript config
├── eslint.config.js        # ESLint configuration
└── index.html              # HTML entry point
```

## Code Architecture

### Build System
- **Vite**: Uses the React plugin for fast HMR and build optimization
- **TypeScript**: Configured with project references for better performance
- **ESLint**: Extended configuration with React Hooks and React Refresh rules

### Styling Approach
- CSS custom properties for theming (`:root` variables)
- Automatic dark/light theme support via `prefers-color-scheme`
- Component-specific CSS files co-located with components
- System font stack for cross-platform consistency

### Entry Points
- `index.html` → `src/main.tsx` → `src/App.tsx`
- React 19 with StrictMode enabled
- Single-page application architecture

## Development Notes

### Current State
The project is currently using the default Vite + React template. The main App component contains placeholder content that should be replaced with calculator functionality.

### TypeScript Configuration
- Uses project references for better build performance
- Separate configs for app code (`tsconfig.app.json`) and build tools (`tsconfig.node.json`)
- Vite environment types included via `vite-env.d.ts`

### Hot Module Replacement
- Vite provides fast HMR out of the box
- React Refresh plugin ensures component state preservation during development
- Edit `src/App.tsx` to see changes instantly

## Port Information

- **Development server**: Default Vite port (typically 5173)
- **Preview server**: Different port (typically 4173)
- Use `npm run dev` and check terminal output for actual port numbers
