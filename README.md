# Playwright Demo Project

This project contains example **end-to-end tests** written with [Playwright](https://playwright.dev).  
It demonstrates how to test a sample web application using Playwright’s test runner.  

---

## 🚀 Setup & Installation

1. **Clone the repository**  
   ```bash
   git clone https://github.com/your-username/playwright-demo.git
   cd playwright-demo
   ```

2. **Install dependencies**  
   ```bash
   npm install
   ```

3. **Install Playwright browsers**  
   ```bash
   npx playwright install
   ```

---

## ▶️ Running Tests

Run all tests in headless mode:
```bash
npx playwright test
```

Run tests in headed mode (with browser UI):
```bash
npx playwright test --headed
```

Run tests in a specific browser:
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Run a single test file:
```bash
npx playwright test tests/demo-app.spec.js
```

---

## 📂 Project Structure
```
playwright-demo/
│── tests/                  # Test files
│   └── demo-app.spec.js    # Example Playwright test suite
│── playwright.config.js    # Playwright configuration
│── package.json            # Dependencies & scripts
│── README.md               # Documentation
```

---

## 📊 Test Reports

After running tests, generate an HTML report:
```bash
npx playwright show-report
```

---

## 🐞 Troubleshooting

### ❌ Error: Unsupported browser "chrome"
Playwright does not support `"chrome"` directly.  
Instead, use the built-in browser projects:  
- `chromium` (for Chrome-based tests)  
- `firefox`  
- `webkit`  

Example:
```bash
npx playwright test --project=chromium
```

### ❌ Locators not working (XPath/CSS)
- Verify the selector with `npx playwright codegen <url>`  
- Prefer `getByRole`, `getByText`, or `getByTestId` instead of raw XPath when possible.  

### ❌ Tests fail with timeout
- Increase timeout in `playwright.config.js`:
```js
timeout: 30000, // 30 seconds
```
- Use `await page.waitForSelector('selector')` before interacting.  

---

## 🐛 Debugging Tips

Run tests with debug mode enabled:
```bash
npx playwright test --debug
```

Pause execution at breakpoints:
```js
await page.pause();
```

Run tests with Playwright Inspector:
```bash
PWDEBUG=1 npx playwright test
```

Run a single test in UI mode:
```bash
npx playwright test --ui
```

Take screenshots and videos (configure in `playwright.config.js`):
```js
use: {
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
}
```

---

## 🌟 Best Practices

- **Use descriptive test names**  
  Good: `test('should display error when login fails')`  
  Bad: `test('login fail')`

- **Group related tests with `test.describe`**  
  ```js
  test.describe('Login functionality', () => {
    test('valid login', async ({ page }) => { ... });
    test('invalid login', async ({ page }) => { ... });
  });
  ```

- **Prefer role-based or test-id selectors**  
  ```js
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.getByTestId('username-input').fill('user123');
  ```

- **Keep tests independent**  
  Each test should set up its own state — avoid relying on the result of a previous test.

- **Organize test files by feature/module**  
  ```
  tests/
  ├── auth/
  │   └── login.spec.js
  ├── dashboard/
  │   └── dashboard.spec.js
  ```

- **Use fixtures for reusable setup**  
  Example: common login steps, API mocks, or database seeds.

- **Run tests in parallel**  
  By default Playwright does this — make sure tests don’t depend on shared state.

---

## 🔄 CI/CD Integration

You can run Playwright tests in **GitHub Actions** (or other CI tools) for continuous integration.  
Here’s an example workflow file:  

Create `.github/workflows/playwright.yml`:

```yaml
name: Playwright Tests

on:
  push:
    branches: [ "main" ]
  pull_request:
    branches: [ "main" ]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 18

      - name: Install dependencies
        run: npm install

      - name: Install Playwright Browsers
        run: npx playwright install --with-deps

      - name: Run tests
        run: npx playwright test

      - name: Upload test report
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: playwright-report
          path: playwright-report
```

This workflow will:  
- Run on every push or PR to the `main` branch  
- Install Node + Playwright  
- Run your test suite  
- Upload the HTML report as a downloadable artifact  


