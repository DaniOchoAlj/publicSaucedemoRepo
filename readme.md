SauceDemo Automation Project (Playwright + TypeScript)
This project implements a robust E-commerce automation suite for SauceDemo using Playwright and TypeScript. It follows senior-level design patterns to ensure scalability and easy maintenance.

🛠 Prerequisites
Node.js: v18.0.0 or higher (Recommended: v20+).

Operating System: Compatible with macOS (including legacy support for macOS 12 Monterey), Windows, or Linux.

Package Manager: npm (comes with Node.js).

🚀 Installation
Clone the repository and navigate to the folder:
npm install


Install the necessary browser binaries (Chromium and Firefox):
npx playwright install chromium firefox --with-deps

🧪 Running Tests
Run all tests (Headless mode)
npx playwright test

Run tests in Headed mode (Visual)
npx playwright test --headed

Run a specific test file
npx playwright test tests/SwagLabsShopping.spec.ts

Run a specific test by name
npx playwright test -g "User should be able to purchase T-Shirts"


Expected Output:
A successful run will display a summary in the terminal:
5 passed (xx.xs)

📊 Viewing Reports
Playwright generates a detailed HTML report after every run. To view it, execute:
npx playwright show-report

🏗 Design Decisions
This framework utilizes the Page Object Model (POM) to decouple the UI interaction logic from the test assertions, enhancing reusability. I implemented Playwright Fixtures to handle test isolation and Page Object instantiation, which eliminates the need for manual setup/teardown in every file. To address the specific environment constraints of macOS 12 (Monterey), I downgraded to Playwright v1.37.0 to ensure stable browser binary compatibility. A significant trade-off was made by shifting from a traditional Cucumber/Gherkin setup to Playwright's Native Steps (test.step); this decision was made to leverage faster execution speeds and superior built-in reporting while maintaining high readability for business stakeholders.