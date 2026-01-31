# SauceDemo Automation Suite (Playwright + TypeScript + POM)

## Overview

This project demonstrates clean, maintainable test automation using [Playwright](https://playwright.dev/) for the [SauceDemo](https://www.saucedemo.com/) e-commerce demo site.

It follows the **Page Object Model (POM)** design pattern for maintainability, integrates with **GitHub Actions** for CI, and includes screenshots + HTML reports on failure. Secure credentials are managed via `.env`.

---

## Getting Started

### Step-by-Step Setup

#### 1. Create project folder

```bash
mkdir saucedemo-playwright-automation
cd saucedemo-playwright-automation

#### 2. Initialize npm project
npm init -y

#### 3. Install dependencies
npm install -D @playwright/test typescript ts-node dotenv
npx playwright install

#### 4. Configure package.json scripts
"scripts": {
  "test": "npx playwright test",
  "debug": "npx playwright test --debug",
  "report": "npx playwright show-report"}

#### 5.  Create TypeScript config
npx tsc --init

Then update tsconfig.json:
{
  "compilerOptions": {
    "target": "ESNext",
    "module": "CommonJS",
    "lib": ["ESNext", "DOM"],
    "moduleResolution": "Node",
    "strict": true,
    "esModuleInterop": true,
    "resolveJsonModule": true,
    "outDir": "dist",
    "skipLibCheck": true
  },
  "include": ["**/*.ts"]}


#### 6. Create folder structure
mkdir pages tests locators utils .github .github/workflows


Environment Variables & Secure Credentials

This project uses a .env file and the dotenv package to manage login credentials securely.

1. Create .env file in the project root (not committed to Git)
USERNAME=standard_user
PASSWORD=secret_sauce

2. Load it in utils/config.ts
import * as dotenv from 'dotenv';
dotenv.config();

export const credentials = {
  username: process.env.USERNAME || '',
  password: process.env.PASSWORD || ''
};

3. Use credentials in your tests
import { credentials } from '../utils/config';
await login.login(credentials.username, credentials.password);

Test Design Strategy

Focus on the most critical flows of the site:
	1.	Login (valid and invalid)
	2.	Add to cart
	3.	Checkout and order completion

These represent high business risk and user impact. 
Tests use a modular POM design with:
	•	Encapsulated page actions
	•	Separate locators/ for maintainable selectors
	•	Clear structure for scaling

## Running Tests

Run all tests
npm test

Run a specific test file
npx playwright test tests/login.spec.ts

Run and debug
npm run debug

View the test report
npm run report

Screenshots & Reports
	•	Screenshots are automatically captured on test failure
	•	HTML reports include traces, logs and screenshots
	•	Configurable via playwright.config.ts


GitHub Actions CI

GitHub workflow file is located in:
.github/workflows/ci.yml

It runs on every push and pull request to:
	•	Install dependencies
	•	Run tests
	•	Upload Playwright report

Future Scaling

To scale this suite further:
	•	Add JSON test fixtures (data-driven testing)
	•	Use tags for smoke vs regression
	•	Break down page objects for larger apps
	•	Support .env.dev, .env.staging, etc.
	•	Add Slack/Teams integration for CI failures

Author

This suite was built manually for a Quality Test Engineer Assessment, with focus on real-world test strategy, maintainability, and automation best practices.

## Dependencies

This project relies on the following packages:

| Package              | Purpose                               |
|----------------------|----------------------------------------|
| [@playwright/test](https://playwright.dev/) | Browser automation framework |
| typescript           | Type safety and modern JavaScript      |
| ts-node              | Run TypeScript directly without build  |
| dotenv               | Load environment variables from `.env` |

Install all dependencies:

```bash
npm install -D @playwright/test typescript ts-node dotenv
npx playwright install

## Environment Info

| Tool    | Version |
|---------|---------|
| Node.js | 18.x    |
| npm     | 9.x     |

Run node -v and npm -v to confirm versions.


.gitignore (recommended)
node_modules/
.env
dist/
.playwright/
playwright-report/
test-results/
.DS_Store
.vscode/

---

