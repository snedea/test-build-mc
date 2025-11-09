# Architecture Documentation

## System Overview

The Simple Calculator is a single-page web application with a clean separation between presentation and business logic.

## Architecture Pattern

**Pattern:** Model-View-Controller (MVC) - Simplified
- **Model:** Calculator class (calculator.js)
- **View:** HTML/CSS (index.html, styles.css)
- **Controller:** Event handlers in index.html <script> section

## Component Breakdown

### 1. Calculator Class (calculator.js)

**Responsibilities:**
- Pure business logic for arithmetic operations
- Input validation
- Error handling

**Methods:**
- `add(a, b)` - Addition
- `subtract(a, b)` - Subtraction
- `multiply(a, b)` - Multiplication
- `divide(a, b)` - Division with zero check

**Design Decisions:**
- Stateless operations (no internal state)
- Returns primitive values or error strings
- Type coercion to Number for flexibility

### 2. User Interface (index.html)

**Structure:**
```
container
├── h1 (title)
├── calculator
│   ├── #display (input[readonly])
│   └── .buttons (grid)
│       ├── .number (0-9)
│       ├── .operator (+, -, *, /)
│       ├── .equals (=)
│       └── .clear (C)
└── footer
```

**Event Handling:**
- Number buttons → Append to current value
- Operator buttons → Store operation and first value
- Equals button → Execute operation and display result
- Clear button → Reset all state

**State Management:**
```javascript
currentValue   // Display value
previousValue  // First operand
operation      // Current operation (+, -, *, /)
```

### 3. Styling (styles.css)

**Design System:**
- Color scheme: Purple gradient background (#667eea → #764ba2)
- Button categories:
  * Numbers: Gray (#e0e0e0)
  * Operators: Purple (#667eea)
  * Equals: Green (#4caf50)
  * Clear: Red (#f44336)

**Layout:**
- CSS Grid for button layout (4 columns)
- Flexbox for centering
- Responsive design principles

## Data Flow

```
User Click
    ↓
Event Listener
    ↓
State Update (currentValue, previousValue, operation)
    ↓
Display Update
    ↓
[If Equals] → Calculator Class → Result → Display
```

## Testing Architecture

### Unit Tests (Jest)
- Target: Calculator class methods
- Environment: Node.js
- Coverage: All operations + edge cases

### E2E Tests (Playwright)
- Target: Full user workflows
- Environment: Chromium browser
- Coverage: UI interactions + error states

### Test Separation Strategy
- Jest: `tests/*.test.js` (excluding `*e2e.test.js`)
- Playwright: `tests/*e2e.test.js`

## Design Decisions

### Why Vanilla JavaScript?
- No build step required
- Fast loading
- Easy to understand
- Minimal dependencies

### Why Separate Calculator Class?
- Testability (unit tests without DOM)
- Reusability
- Clear separation of concerns

### Why Input Element for Display?
- Built-in text handling
- Copy/paste support
- Accessibility features

## File Dependencies

```
index.html
├── imports calculator.js
└── imports styles.css

tests/calculator.test.js
└── requires calculator.js

tests/e2e.test.js
└── tests index.html (via server)
```

## Performance Considerations

- **No external API calls** - Instant response
- **Minimal DOM manipulation** - Only display updates
- **Static assets only** - Fast hosting on GitHub Pages
- **Small bundle size** - < 10KB total

## Security Considerations

- **No eval()** - Safe execution
- **Type validation** - Number coercion prevents injection
- **Read-only display** - No direct user input to display
- **No sensitive data** - No storage or transmission

## Future Enhancement Opportunities

1. Keyboard support
2. Calculation history
3. Memory functions (M+, M-, MR, MC)
4. Scientific operations
5. Dark mode toggle
6. Persistent settings (localStorage)
