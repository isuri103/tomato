# Copilot Instructions for Zomato Frontend Project

## Project Overview
This is a React-based food delivery application frontend built with Vite. The project includes user-facing components and admin assets, suggesting a dual-interface system for customers and administrators.

## Architecture
- **Framework**: React 19 with Vite for build tooling
- **Routing**: React Router DOM for navigation
- **Structure**:
  - `src/components/`: Reusable UI components (e.g., navbar in `navbar/` subfolder with paired CSS)
  - `src/pages/`: Page-level components (currently empty)
  - `src/assets/`: Static assets split into `frontend_assets/` (user interface) and `admin_assets/` (admin interface)
- **Asset Management**: Images and icons imported as ES modules in `assets.js` files, exported as named objects

## Key Patterns
- **Component Organization**: Components live in subfolders with co-located CSS files (e.g., `components/navbar/navbar.jsx` and `navbar.css`)
- **Asset Imports**: Import assets from specific subfolders: `import { assets } from '../../assets/frontend_assets/assets'` for frontend, `admin_assets` for admin
- **Naming**: Component functions use lowercase (e.g., `const navbar = () =>`), contrary to React conventions
- **JSX Attributes**: Use `className` for CSS classes, `{variable}` for dynamic values (avoid string literals like `"{assets.logo}"`)

## Development Workflow
- **Start Dev Server**: `npm run dev` (Vite with HMR)
- **Build**: `npm run build` (production build to `dist/`)
- **Lint**: `npm run lint` (ESLint with React hooks and refresh rules)
- **Preview**: `npm run preview` (serve built app locally)

## Conventions
- **Imports**: Prefer named imports for assets and components
- **File Structure**: Keep related files (JSX, CSS) in component subfolders
- **ESLint**: Follows standard React rules; ignores `dist/` folder
- **Dependencies**: Minimal setup with React, React DOM, and Router; no testing framework yet

## Common Pitfalls
- Ensure asset paths point to correct subfolder (`frontend_assets` vs `admin_assets`)
- Use PascalCase for JSX component tags, even if function is lowercase
- Update `assets.js` files when adding new images/icons</content>
<parameter name="filePath">c:\Users\ISURI\Desktop\zomoto\.github\copilot-instructions.md