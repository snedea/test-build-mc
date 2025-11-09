# Simple Calculator

A clean, modern calculator web application built as a Context Foundry test build.

## Features

- ✨ Basic arithmetic operations (addition, subtraction, multiplication, division)
- 🎨 Beautiful gradient UI design
- ✅ Comprehensive test coverage (unit + E2E)
- 🚀 Fast and lightweight
- 📱 Responsive design

## Installation

```bash
# Clone the repository
git clone https://github.com/snedea/test-build-mc.git
cd test-build-mc

# Install dependencies
npm install
```

## Usage

### Run Development Server

```bash
npm run dev
```

This will start a local server at `http://localhost:8080` and open the calculator in your browser.

### Run Tests

```bash
# Run unit tests
npm test

# Run E2E tests (requires Playwright)
npm run test:e2e
```

## Project Structure

```
test-build-mc/
├── index.html              # Main calculator interface
├── calculator.js           # Calculator business logic
├── styles.css              # Styling
├── tests/
│   ├── calculator.test.js  # Unit tests (Jest)
│   └── e2e.test.js         # E2E tests (Playwright)
└── package.json            # Dependencies and scripts
```

## Technologies

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Testing:** Jest (unit tests), Playwright (E2E tests)
- **Dev Server:** http-server

## Testing

The project includes comprehensive testing:

- **Unit Tests:** 10 tests covering all calculator operations
- **E2E Tests:** 5 tests validating browser functionality
- **Coverage:** All arithmetic operations, edge cases, and UI interactions

Run `npm test` to execute all tests.

🤖 Generated with Context Foundry
