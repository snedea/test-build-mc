# Testing Documentation

## Test Strategy

This project uses a comprehensive testing approach with two levels:
1. **Unit Tests** - Test business logic in isolation
2. **E2E Tests** - Test user workflows in real browser

## Running Tests

### All Tests
```bash
npm test && npm run test:e2e
```

### Unit Tests Only
```bash
npm test
```

### E2E Tests Only
```bash
npm run test:e2e
```

## Unit Tests (Jest)

### Configuration
- **File:** `jest.config.js`
- **Test files:** `tests/*.test.js` (excluding `*e2e.test.js`)
- **Environment:** Node.js

### Test Coverage

#### Addition Tests
```javascript
✓ should add two positive numbers (2 + 3 = 5)
✓ should add zero (0 + 0 = 0)
✓ should add negative numbers (-5 + -3 = -8)
```

#### Subtraction Tests
```javascript
✓ should subtract two numbers (10 - 4 = 6)
✓ should subtract to negative (3 - 5 = -2)
```

#### Multiplication Tests
```javascript
✓ should multiply two numbers (7 * 8 = 56)
✓ should multiply by zero (5 * 0 = 0)
```

#### Division Tests
```javascript
✓ should divide two numbers (20 / 4 = 5)
✓ should return error for division by zero
✓ should divide to decimal (10 / 3 ≈ 3.333)
```

### Adding New Unit Tests

1. Open `tests/calculator.test.js`
2. Add new test in appropriate describe block:
```javascript
test('should handle your case', () => {
  expect(calculator.operation(a, b)).toBe(expected);
});
```

## E2E Tests (Playwright)

### Configuration
- **File:** `playwright.config.js`
- **Test files:** `tests/*e2e.test.js`
- **Browser:** Chromium (headless)
- **Server:** Auto-started on localhost:8080

### Test Coverage

```javascript
✓ should load calculator page successfully
  - Page title check
  - Display visibility check
  - Initial value check (0)

✓ should perform basic addition
  - Click sequence: 2 + 3 =
  - Result verification: 5

✓ should clear display
  - Enter numbers: 9, 9
  - Click clear button
  - Verify reset to 0

✓ should handle division by zero
  - Click sequence: 5 / 0 =
  - Error message verification

✓ should have no console errors
  - Console monitoring
  - Interaction testing
  - Error collection
```

### Adding New E2E Tests

1. Open `tests/e2e.test.js`
2. Add new test in test.describe block:
```javascript
test('should do something', async ({ page }) => {
  await page.goto('/');
  await page.waitForSelector('#display');
  
  // Your test actions
  await page.click('button[data-value="1"]');
  
  // Your assertions
  const display = page.locator('#display');
  const value = await display.inputValue();
  expect(value).toBe('expected');
});
```

## Test Results

### Latest Test Run (Iteration 3)

**Unit Tests:**
- Status: ✅ PASSED
- Tests: 10/10
- Duration: < 1 second
- Suites: 1 passed

**E2E Tests:**
- Status: ✅ PASSED
- Tests: 5/5
- Duration: 2.9 seconds
- Browser: Chromium

**Total:** 15/15 tests passing

## Continuous Integration

This project is ready for CI/CD integration:

```yaml
# Example GitHub Actions workflow
- run: npm install
- run: npm test
- run: npx playwright install --with-deps
- run: npm run test:e2e
```

## Test Iteration History

### Iteration 1
- **Issue:** Jest/Playwright configuration conflict
- **Fix:** Updated jest.config.js to exclude e2e tests
- **Result:** Unit tests passed

### Iteration 2
- **Issue:** Playwright assertion errors
- **Fix:** Changed from toHaveValue() to inputValue()
- **Result:** Partial pass

### Iteration 3
- **Result:** ✅ All tests passing
- **Quality:** Excellent

## Troubleshooting Tests

### Jest Tests Fail to Run
```bash
# Clear Jest cache
npx jest --clearCache

# Reinstall dependencies
rm -rf node_modules
npm install
```

### Playwright Tests Timeout
```bash
# Increase timeout in playwright.config.js
timeout: 60000  // 60 seconds

# Or run with more time per test
npx playwright test --timeout=60000
```

### Browser Not Found
```bash
# Reinstall Playwright browsers
npx playwright install
```

## Test-Driven Development

To add a new feature:
1. Write failing unit test
2. Implement feature in calculator.js
3. Run tests until passing
4. Write E2E test for UI integration
5. Implement UI changes
6. Run E2E tests until passing
