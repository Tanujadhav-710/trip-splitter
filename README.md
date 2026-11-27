# Trip Splitter

A React and TypeScript application that helps friends manage shared trip expenses and calculate individual balances.

## Features
- Add expenses with description, amount, date, payer and category.
- Split expenses equally, by exact amounts or percentages.
- View member balances and expense history.
- Filter expenses by category and view the filtered total.
- Delete expenses with confirmation.
- Persist data using browser localStorage.
- Responsive layout for mobile and desktop.

## How to Run

```bash
git clone https://github.com/Tanujadhav-710/trip-splitter.git
cd trip-splitter
npm install
npm run dev
```

## Other Commands

```bash
npm run build
npm run typecheck
npm run lint
npm test -- --run
```

## Unfinished Items

All required assignment features have been implemented.

## Three Design Decisions

1. **Redux Toolkit:** Used to manage shared trip members and expenses in a centralized store.
2. **Paise-based calculations:** Stored money as integer paise to avoid floating-point precision errors. Equal splits distribute remaining paise to the first selected members.
3. **Reusable utility functions:** Kept split calculations, balance calculations and money formatting separate from React components for easier testing and maintenance.

## Future Improvements

- Add the ability to edit existing expenses.
- Add expense summaries and visual reports.
- Improve the interface with additional accessibility enhancements.

## AI Usage

AI tools were used for guidance, debugging, code suggestions and understanding React, Redux Toolkit and TypeScript concepts. The generated suggestions were reviewed, tested and adapted during development.