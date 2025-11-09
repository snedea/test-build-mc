# Installation Guide

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- Git (optional, for cloning)

## Installation Steps

### 1. Clone or Download

```bash
git clone https://github.com/snedea/test-build-mc.git
cd test-build-mc
```

Or download and extract the ZIP file.

### 2. Install Dependencies

```bash
npm install
```

This will install:
- Jest (unit testing)
- Playwright (E2E testing)
- http-server (development server)

### 3. Verify Installation

Run tests to verify everything is working:

```bash
npm test
```

Expected output: All 10 unit tests passing.

## Troubleshooting

### Issue: npm install fails

**Solution:** Update npm to the latest version
```bash
npm install -g npm@latest
```

### Issue: Playwright browser not installed

**Solution:** Install Playwright browsers
```bash
npx playwright install
```

### Issue: Port 8080 already in use

**Solution:** Change port in playwright.config.js or stop the service using port 8080
```bash
lsof -ti:8080 | xargs kill
```

## Next Steps

After installation, see [USAGE.md](./USAGE.md) for instructions on running the calculator.
