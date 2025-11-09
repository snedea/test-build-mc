# Usage Guide

## Getting Started

### Starting the Development Server

```bash
npm run dev
```

This will:
1. Start http-server on port 8080
2. Automatically open your default browser
3. Navigate to http://localhost:8080

The calculator will be displayed and ready to use.

## Using the Calculator

### Basic Operations

1. **Addition**
   - Click number buttons (e.g., 5)
   - Click the + button
   - Click another number (e.g., 3)
   - Click = button
   - Result: 8

2. **Subtraction**
   - Click first number
   - Click the - button
   - Click second number
   - Click = button

3. **Multiplication**
   - Click first number
   - Click the * button
   - Click second number
   - Click = button

4. **Division**
   - Click first number (dividend)
   - Click the / button
   - Click second number (divisor)
   - Click = button

### Special Features

- **Clear (C):** Resets the calculator to 0
- **Division by Zero:** Displays "Error: Division by zero" message

## Examples

### Example 1: Simple Addition
```
7 + 8 = 15
```

### Example 2: Chain Operations
```
10 - 4 = 6
(then) 6 * 2 = 12
```

### Example 3: Division
```
20 / 4 = 5
```

### Example 4: Error Handling
```
5 / 0 = Error: Division by zero
```

## Keyboard Support

Currently, the calculator only supports mouse/touch input. Future versions may include keyboard support.

## Running Tests

### Unit Tests
```bash
npm test
```

Runs Jest unit tests for calculator logic.

### E2E Tests
```bash
npm run test:e2e
```

Runs Playwright browser tests to verify UI functionality.

## Configuration

The calculator works out of the box with no configuration needed.

For advanced users, you can modify:
- `styles.css` - Change colors and layout
- `calculator.js` - Add new operations
- `index.html` - Modify UI structure
