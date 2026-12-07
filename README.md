# DevBurger — Full-Stack Restaurant Ordering App

**A full-stack restaurant ordering experience built with React, Node.js, PostgreSQL, MongoDB, and Stripe.**

DevBurger is a guided Full Stack project developed during my training at **DevClub**. The application brings together customer-facing ordering flows and an administrative dashboard, connecting a React frontend to a REST API.

The guided implementation is complete. This repository represents my learning journey through frontend development, API integration, state management, authentication, and full-stack application workflows.

Beyond following the course, I explored debugging, validation, API security, data consistency, and improvements to the original implementation.

**Project status:** Guided implementation completed · Portfolio project · Local development environment

## Overview

The application supports two main experiences:

**Customer experience**
- User registration and login
- Product catalog organized by categories
- Featured products and promotional items
- Shopping cart with quantity management
- Order summary and checkout
- Stripe integration using test payments
- Payment confirmation and status feedback

**Administrative dashboard**
- Separate admin interface and navigation
- Order listing and status filtering
- Expandable order details
- Order status management
- Product listing and offer indicators
- Product creation and editing
- Image uploads and category selection

The frontend communicates with a separate Node.js/Express API responsible for authentication, business rules, data persistence, and payment initialization.

## Tech Stack

| Area | Technologies |
|---|---|
| Frontend | React 19, JavaScript, Vite |
| Routing | React Router |
| Styling | styled-components, Material UI |
| State management | React Context API, Hooks |
| Forms and validation | React Hook Form, Yup |
| HTTP communication | Axios |
| Payment integration | Stripe.js, React Stripe.js |
| UI components | React Select, React Multi Carousel, Phosphor Icons |
| Developer tools | pnpm, Biome, Git, GitHub |

**Backend:** Node.js, Express, PostgreSQL, Sequelize, MongoDB, Mongoose, JWT, bcrypt, Multer, and Stripe.

## Application Architecture

The project uses separate repositories for the frontend and backend.

```text
                      React + Vite
                            |
                React Router / Context API
                            |
                          Axios
                            |
                     REST API / JWT
                            |
                    Node.js + Express
                            |
            +---------------+---------------+
            |               |               |
        PostgreSQL       MongoDB          Stripe
            |               |               |
       Users            Orders          Payment
       Products         Status          Intents
       Categories
```

**Frontend repository:** [devburger-interface](https://github.com/brunohsantana-dev/devburger-interface)

**Backend repository:** [devburger-api](https://github.com/brunohsantana-dev/devburger-api)

### Frontend Structure

```text
src/
├── assets/          # Images, logos, and visual assets
├── components/      # Reusable UI components
├── config/          # Stripe configuration
├── hooks/           # User and cart context providers
├── layouts/         # Customer and admin layouts
├── pages/
│   ├── Admin/
│   │   ├── EditProduct/
│   │   ├── NewProduct/
│   │   ├── Orders/
│   │   └── Products/
│   ├── Cart/
│   ├── Checkout/
│   ├── CompletedPayment/
│   ├── Home/
│   ├── Login/
│   ├── Menu/
│   └── Register/
├── routes/          # Application routes
├── services/        # Axios client
├── styles/          # Global styles and theme
├── utils/           # Formatting utilities
└── main.jsx         # Application entry point
```

## How It Works

### Authentication

Users register and authenticate through the backend API. After login, the frontend stores user information and a JWT in localStorage.

An Axios request interceptor attaches the token to authenticated API requests.

The application provides separate customer and administrator layouts. Administrative API operations are additionally protected by backend authorization middleware.

### Catalog and Shopping Cart

Products and categories are retrieved from the API.

Customers can browse products, filter them by category, and add items to their shopping cart.

The cart uses React Context API to manage product quantities and persists its state in localStorage.

Product prices are stored as integer cent values by the backend and formatted as Brazilian reais in the interface.

### Checkout and Payments

The checkout uses Stripe PaymentIntents and Stripe Elements in test mode.

The backend calculates product totals using catalog prices stored in PostgreSQL, rather than trusting prices submitted by the browser.

For immediately successful payments, the frontend submits the order to the API and displays payment feedback.

**Important:** This is an educational payment integration, not a production-ready payment workflow. Order creation is not yet driven by verified Stripe webhooks, and some payment flows require additional handling.

### Administrative Dashboard

Administrators can access dedicated pages for managing orders and products.

The order-management interface supports status filtering, expandable product details, and status updates through the REST API.

Product forms use React Hook Form and Yup for validation, with multipart uploads handled by the backend.

## Engineering Decisions and Learning

The project provided hands-on experience with several full-stack development concepts:

**State management:** separating global application state, such as authenticated user information and shopping cart contents, from component-specific state.

**Data integration:** coordinating a React frontend with relational and document databases through a REST API.

**Authorization:** distinguishing frontend route restrictions from actual backend access control.

**Data validation:** applying validation on both sides of the application and treating backend rules as authoritative.

**Payment amounts:** representing monetary values as integer cents and calculating payment totals from server-side product records.

**Debugging:** investigating problems across the UI, network requests, controllers, and database interactions.

The accompanying backend includes automated checkpoint tests covering selected validation, authentication, authorization, order isolation, and HTTP error-handling scenarios.

## Running Locally

### Prerequisites

- Node.js 24+
- pnpm
- PostgreSQL
- MongoDB
- Stripe test credentials
- The DevBurger backend running locally

### 1. Clone the frontend

```bash
git clone https://github.com/brunohsantana-dev/devburger-interface.git
cd devburger-interface
```

### 2. Install dependencies

```bash
pnpm install --frozen-lockfile
```

### 3. Configure and start the backend

Clone the [DevBurger API repository](https://github.com/brunohsantana-dev/devburger-api) and follow its setup instructions.

The API requires PostgreSQL, MongoDB, database configuration, a JWT secret, and a Stripe test secret key.

The frontend currently expects the API at:

```text
http://localhost:3001
```

### 4. Start the frontend

```bash
pnpm dev
```

Open the local address displayed by Vite, normally:

```text
http://localhost:5173
```

### 5. Available commands

```bash
pnpm dev       # Start development server
pnpm build     # Generate production build
pnpm preview   # Preview production build
pnpm lint      # Run Biome linting
pnpm check     # Run Biome checks
```

**Administrator access:** Public registration creates regular customer accounts. An administrator account must be provisioned separately in the development database.

**Payments:** Use Stripe test mode only. Do not use real payment credentials or treat this implementation as a live commerce system.

## Project Screenshots

Screenshots of the customer interface, shopping cart, checkout, product management, and order dashboard will be added to document the completed application.

A public interactive demo is not currently provided.

## Known Limitations and Future Improvements

The guided project is complete, but the application remains a learning and portfolio project.

Potential improvements include:

- Integrating Stripe webhooks, payment verification, and idempotent order processing
- Reconciling delivery fees with the actual payment amount
- Improving payment flows that require redirects
- Strengthening product validation and image-upload handling
- Making API URLs configurable for deployment
- Improving responsive behavior and accessibility
- Expanding automated testing and error-state coverage
- Optimizing large visual assets
- Improving deployment and local environment reproducibility
- Documenting performance through controlled load testing

These improvements are not presented as features already delivered.

## Next Chapter — An Independent Version

DevBurger started as a guided learning project.

The next step is to use the knowledge gained to create an independently designed restaurant-ordering experience with its own visual identity, improved user experience, and selected technical enhancements.

The original DevBurger will remain a record of the learning process, while the new version can evolve into a stronger portfolio case study and a potential demonstration for customized business applications.

Any commercial adaptation will require additional technical validation and compliance with applicable rights to course-provided code and assets.

---

## Em português

O **DevBurger** é uma aplicação Full Stack de pedidos para hamburgueria, desenvolvida como projeto guiado durante minha formação na DevClub.

O sistema integra uma interface React com uma API Node.js/Express, utilizando PostgreSQL para usuários, produtos e categorias, MongoDB para pedidos e Stripe para pagamentos em ambiente de testes.

A aplicação contempla cadastro e autenticação, cardápio, carrinho, checkout e um painel administrativo para gerenciar produtos e pedidos.

Além da implementação acompanhada nas aulas, trabalhei conceitos de validação, autorização, tratamento de erros, integridade dos dados e depuração de problemas entre frontend e backend.

**O projeto guiado foi concluído.** A próxima etapa é aplicar o aprendizado em uma versão autoral, com identidade visual própria, melhorias de experiência e evolução técnica.

Este repositório representa minha jornada de aprendizado e desenvolvimento Full Stack. Não é apresentado como um sistema comercial pronto para produção.

---

**Developed by [Bruno Santana](https://github.com/brunohsantana-dev)**

*Guided project: DevClub · 2026*
