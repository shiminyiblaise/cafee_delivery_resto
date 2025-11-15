# Figure EAT Out CAFÉ - Complete Ordering System

A comprehensive, secure, and feature-rich cafe ordering system with admin dashboard, customer portal, and multi-language support.

## Features

### Customer Features
- **Browse Menu**: View categorized products (Cold Coffee Brew, Espresso, Snacks)
- **Shopping Cart**: Add/remove items, adjust quantities, view totals
- **Order Management**: Track order history and status
- **User Profile**: View loyalty card and rewards progress
- **Multi-language**: English, French, Spanish support
- **Theme Toggle**: Light and dark mode
- **Secure Checkout**: Multiple payment methods supported

### Admin Features
- **Dashboard**: Real-time order statistics and analytics
- **Order Management**: View, process, and track all orders
- **Product Management**: CRUD operations for menu items
- **Customer Management**: View customer data and history
- **Events & Promotions**: Manage special offers and events

### Security Features
- Input sanitization (XSS protection)
- CSRF token generation
- Rate limiting
- Secure password handling
- Clean code with ESLint and Prettier

### Payment Methods Supported
- PayPal
- MTN Mobile Money
- Orange Money
- Visa
- Mastercard
- Google Pay
- Apple Pay
- UBA Bank Transfer

## Admin Credentials
- **Username**: admin237
- **Password**: 2468admin

## Tech Stack
- React 18 with TypeScript
- Tailwind CSS for styling
- React Router for navigation
- Context API for state management
- Lucide React for icons
- Vite for build tooling

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Lint code
npm run lint
```

## Project Structure
```
src/
├── components/       # Reusable UI components
├── contexts/         # React Context providers
├── data/            # Static data and mock data
├── pages/           # Page components
├── utils/           # Utility functions
└── App.tsx          # Main app component
```

## Security Best Practices
- All user inputs are sanitized
- Authentication state managed securely
- CSRF protection implemented
- Rate limiting on sensitive operations
- No sensitive data in localStorage (except encrypted tokens)

## License
© 2025 Figure EAT Out CAFÉ. All rights reserved.
