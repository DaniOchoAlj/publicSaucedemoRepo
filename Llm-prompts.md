# LLM Usage Documentation

This document outlines how AI assistance (Gemini) was utilized during the development of this assessment.

## 1. Strategy & Rationale
I used AI as a "Pair Programmer" to accelerate the migration of legacy Java/Selenium code to a modern Playwright/TypeScript architecture. My focus was on ensuring the translation followed Playwright best practices rather than a literal line-by-line copy.

## 2. Key Prompts Used

### Migration of Page Objects
* **Prompt:** "Convert this Java/Selenium Page Object to TypeScript/Playwright. Use the `Locator` API and ensure methods return `Promise<void>` or the next Page Object for chaining."
* **Utility:** Helped in quickly mapping CSS/XPath selectors to Playwright's `locator` syntax.

### Environment Troubleshooting (macOS Monterey)
* **Prompt:** "Playwright install fails on macOS 12 with WebKit error. How can I downgrade or configure Playwright to run on legacy macOS versions?"
* **Utility:** Crucial for identifying that version `1.37.0` was necessary for system compatibility.

### Logic Refactoring (Stale Element Handling)
* **Prompt:** "My loop to remove items from the cart is failing because the DOM refreshes after each click. Suggest a robust way to iterate and click dynamic buttons in Playwright."
* **Utility:** Provided the `while (count > 0)` logic to handle the dynamic shopping cart.

## 3. Human Validation & Refining
While the AI provided initial code structures:
* I manually corrected the `moduleResolution` in `tsconfig.json` which the AI initially suggested as a deprecated version.
* I refined the `test.step` descriptions to match the original Gherkin business logic.
* I performed the final debugging of the SauceDemo sidebar animation, adding necessary `waitFor` states that the AI missed in the first iteration.

## 4. Java to TypeScript Migration Strategy
The migration was not a literal translation but a re-architecture following Playwright's best practices. Specific prompts were used to transform the **Selenium/TestNG/Cucumber** structure into a modern **Playwright/Fixtures** model.

* **Refactoring Page Objects:**
    * **Prompt:** "I have a Java class using `WebDriverWait` and `ExpectedConditions`. Transform it to TypeScript leveraging Playwright’s *Auto-waiting* to eliminate unnecessary explicit waits."
    * **Outcome:** Redundant code blocks were removed, relying on Playwright's native ability to wait for elements to be actionable.
* **Collection Handling (Lists vs. Locators):**
    * **Prompt:** "In Java, I use `List<WebElement>` and a `for` loop to extract text. How can I simplify this in Playwright using `allTextContents`?"
    * **Outcome:** Significant code reduction in `SwagLabsPage.ts` and `KartPage.ts`, moving from manual loops to single-line native methods.
* **From Inheritance to Fixtures:**
    * **Prompt:** "My `Base.java` class uses `@Before` to instantiate pages. Help me create a Playwright `fixture` to inject these pages directly into the tests without using class inheritance."
    * **Outcome:** Successfully implemented `fixtures/base.ts`, making tests more modular and easier to run in parallel.

## 5. BDD to Native Step Migration
To maintain the business-readable nature of the original Gherkin files, I used AI assistance to bridge the gap between BDD and native Playwright reporting.

* **Prompt:** "I have these Cucumber Step Definitions. Help me migrate them to a `.spec.ts` file using `test.step` so the final HTML report maintains the same narrative as the original `.feature` file."
* **Impact:** The final report (`npx playwright show-report`) remains understandable for non-technical stakeholders, fulfilling the original purpose of BDD without the overhead of additional dependencies.

## 6. Documenting the Process (LLM-Prompts File)
Finally, I utilized AI assistance to structure this transparency document.

* **Prompt:** "Help me draft an `Llm-prompts.md` file that explains my workflow with you. I want to highlight that I validated every technical decision, especially the compatibility workarounds for macOS 12 and the dynamic deletion logic in the cart."
* **Purpose:** This ensured the documentation clearly communicates that while the AI acted as a productivity co-pilot, the architectural design and critical debugging—such as version downgrading and handling Stale Element-like behaviors—were directed by human technical judgment.

## 7. CI/CD Pipeline & Dependency Troubleshooting
During the implementation of GitHub Actions, a compatibility conflict emerged between the legacy Playwright version (required for macOS 12) and the modern Ubuntu environments used by GitHub runners.

* **The Problem:** The Ubuntu 24.04 (Noble) runner failed to install browser dependencies because of a missing library candidate (`libasound2`), which has been renamed in newer Linux distributions.
* **The AI Prompt:** "My GitHub Action is failing with 'Package libasound2 has no installation candidate' while using Playwright 1.37. How can I resolve this without breaking my local legacy environment?"
* **The Solution & Human Validation:** * I decided to pin the GitHub runner to `ubuntu-22.04` (Jammy), which still maintains the naming conventions for the required libraries. 
    * I also implemented a dynamic upgrade step (`npm install -D @playwright/test@latest`) within the CI pipeline. This allows the cloud environment to use modern binaries while keeping my local `package.json` stable for macOS 12 development.
* **Result:** A successful "Green Build" in the cloud that mirrors the local test execution, demonstrating a balance between legacy support and modern CI practices.