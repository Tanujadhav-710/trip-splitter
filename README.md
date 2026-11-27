
# Trip Splitter

A React and TypeScript application for managing shared trip expenses. Users can record expenses, split costs among trip members, and track individual balances.

## Features

- View trip members and their balances.
- Add expenses with description, amount, date, payer, and category.
- Split expenses equally, by exact amounts, or by percentages.
- Filter expenses by category.
- View the total amount of filtered expenses.
- Delete expenses with confirmation.
- Save expense data using localStorage.
- Display balances showing who owes money and who gets money back.

## Technologies Used

- React
- TypeScript
- Redux Toolkit
- React Router
- CSS
- Vitest and React Testing Library
- Vite

## Getting Started

### Prerequisites

Install Node.js and npm.

### Installation

Clone the repository:

```bash
git clone https://github.com/Tanujadhav-710/trip-splitter.git
```

Move into the project folder:

```bash
cd trip-splitter
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Available Commands

- `npm run dev` – Start the development server.
- `npm run build` – Create a production build.
- `npm run typecheck` – Check TypeScript errors.
- `npm run lint` – Run ESLint.
- `npm test -- --run` – Run tests.

## Design Decisions

1. **Paise-based calculations:** Money is stored as integer paise to avoid floating-point calculation errors.
2. **Redux Toolkit:** Centralizes expense and member data so different components can access and update the same state.
3. **localStorage:** Preserves expenses when the page is refreshed. Sample data is loaded when no valid saved data exists.
4. **Equal split rounding:** Any remaining paise is assigned to the first selected members in order, ensuring the total shares match the expense amount.

## Future Improvements

- Add authentication and user-specific trips.
- Support multiple trips.
- Add expense charts and downloadable reports.

## AI Usage

AI tools were used for development guidance, debugging, and understanding React, TypeScript, and expense-splitting logic. The implementation and code were reviewed and tested to understand how the application works.
