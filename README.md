# Automation Exercise Halo - Sias Shaw Alex

Hi HALO team I'm Alex Sias, a QA Automation Engineer, this is my project for the automation exercise, is a WebUI automation framework built with WebdriverIO and Cucumber, following the Page Object Model (POM) design pattern and also I've integrated Allure to provide clean, BDD-style execution reports complete with automated screenshots.

## What this project uses

- **Automation tool:** WebdriverIO
- **Test framework:** Cucumber (BDD)
- **Design pattern:** Page Object Model (POM)
- **Language:** TypeScript
- **Reporting:** Allure Report
- **Browser driver:** Chrome via WebdriverIO local runner

## Project structure

- `wdio.conf.ts` — WebdriverIO configuration file.
- `package.json` — dependency list and run scripts.
- `tsconfig.json` — TypeScript compiler settings.
- `features/` — Cucumber feature files and step definitions.
  - `features/*.feature` — feature scenarios written in Gherkin.
  - `features/step-definitions/steps.ts` — step implementation for feature steps.
  - `features/pageobjects/` — page objects used by the steps.
- `allure-results/` — generated test results for Allure.

## Why this setup was selected

- **WebdriverIO** is the tool that you prefer and also is stable and a modern automation tool for browser testing with a simple learning curve
- **Cucumber** it makes the test cases easy to read and business-friendly using Gherkin syntax.
- **Page Object Model** separates page structure and interactions from test logic, making the suite easier to maintain.
- **Allure Report** provides a visual reporting that includes steps, attachments, screenshots, and scenario details.

## Implementation details

### Test approach

- The two scenarios that were required are in `haloTest.feature` file using `Given`, `When`, and `Then` steps.
- Step definitions in `features/step-definitions/steps.ts` map those Gherkin steps to browser actions.
- Page-specific selectors and actions are encapsulated in page object classes under `features/pageobjects/`.
- Scenarios include flows such as login, adding a product to the cart, validating cart contents, and removing items.

### Page Object Model

- `Page` is the base object with common methods such as `open()`.
- `LoginPage` handles login selectors and actions.
- `ProductsPage` contains product page selectors and actions like adding items to cart.
- `CartPage` contains selectors for cart page validation.

### Reporting

- Allure is configured in `wdio.conf.ts` using the `allure` reporter.
- Screenshots are attached to reports at the step level
- The report includes Cucumber steps

## Setup and dependencies

### Prerequisites

- Node.js 18.x or later
- npm installed
- Chrome browser installed
- Cucumber for Visual studio Code plugin 
### Install dependencies

From the project root:

```powershell
npm install
```

### If Allure CLI is not installed globally

```powershell
npm install --save-dev allure-commandline
```

## How to run tests

### Run the full suite

```powershell
npm run wdio
```

### Run a single feature or scenario

Use tags in the feature and run by tag expression:

```powershell
npm run wdio -- --cucumberOpts.tagExpression "@cart"
```

### Clean previous Allure results

```powershell
npm run clean
```

## Generate and view Allure report

```powershell
npx allure serve ./allure-results
```

Or generate without opening:

```powershell
npx allure generate ./allure-results -o ./allure-report
```

Then open `./allure-report/index.html`.

## Notes

- The suite is designed to be easy to extend by adding new page objects and feature files.
- The use of POM isolates selector changes from test logic, so UI updates only require page object updates.
- Allure screenshot attachments help diagnose UI failures quickly.
