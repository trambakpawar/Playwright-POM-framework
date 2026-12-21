Playwright TypeScript Enterprise Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-Automation-2EAD33?logo=playwright) ![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue?logo=typescript) ![Node.js](https://img.shields.io/badge/Node.js-22-green?logo=node.js) ![GitHub Actions](https://img.shields.io/badge/CI-GitHub%20Actions-blue?logo=githubactions) ![License](https://img.shields.io/badge/License-MIT-green.svg)

Overview

An enterprise-oriented test automation framework built using Playwright and TypeScript.

This project demonstrates a scalable approach to UI and API automation, including reusable fixtures, Page Object Model, API client architecture, schema validation, cross-browser execution, reporting, and CI/CD integration.

The framework is designed to be application-agnostic and configurable through environment variables.

Technology Stack
Playwright Test
TypeScript
Node.js
Zod
Faker.js
Pino
Allure Reporting
GitHub Actions
ESLint
Prettier
Key Features
UI Automation
Page Object Model
Reusable page components
Custom fixtures
Role-based locators
Browser-specific execution
Screenshot, video and trace collection
API Automation
REST API testing
Reusable API client
GET, POST, PUT, PATCH and DELETE
Response status validation
Schema validation using Zod
Dynamic test data
Framework Architecture
Modular folder structure
Environment configuration
Dependency injection through fixtures
Centralized logging
Separation of test logic and framework infrastructure
Reporting
Playwright HTML reports
Allure reports
Failure screenshots
Execution traces
Video recordings on failure
CI/CD
Pull request validation
Automated smoke tests
Manual regression execution
Scheduled cross-browser execution
CI artifact publishing
Project Structure

See the source folders for the separation of API clients, page objects, fixtures, utilities, schemas, configuration and test scenarios.

Prerequisites
Node.js 22 or compatible supported LTS release
npm
Git
Installation
bash
git clone https://github.com/YOUR_USERNAME/playwright-typescript-enterprise-framework.git

cd playwright-typescript-enterprise-framework

npm install

npx playwright install

Environment Configuration

Copy .env.example to .env and configure the application URLs and credentials.

bash
cp .env.example .env


Never commit .env or real credentials.

Execution Commands

Run all tests:

bash
npm test


Run UI tests:

bash
npm run test:ui


Run API tests:

bash
npm run test:api


Run integration tests:

bash
npm run test:integration


Run smoke tests:

bash
npm run test:smoke


Run regression tests:

bash
npm run test:regression


Run in headed mode:

bash
npm run test:headed


Run against Chromium:

bash
npm run test:chromium


Run code quality checks:

bash
npm run quality


Open HTML report:

bash
npm run report:html


Generate Allure report:

bash
npm run test:allure
npm run test:allure:open

Architecture

The framework follows a layered architecture:

Test layer: contains business-focused test scenarios.
Fixture layer: provides reusable dependencies.
Page and component layer: encapsulates UI interactions.
API layer: encapsulates endpoint operations.
Utility layer: provides reusable framework functionality.
Configuration layer: manages environments and execution settings.
Design Principles
Test independence and isolation
Reusability without unnecessary abstraction
Readable and maintainable test scenarios
Explicit configuration
Secure credential handling
Reliable assertions
Actionable test diagnostics
Future Enhancements
Accessibility automation with axe-core
Visual regression testing
Authentication state management
Database validation
Contract testing
Advanced test data management
Containerized execution
Test result analytics
Author

Created as a professional test automation engineering portfolio project.

Focus: Quality Engineering | Playwright | TypeScript | UI Automation | API Automation | CI/CD

License


# 1. Create project
mkdir playwright-typescript-enterprise-framework
cd playwright-typescript-enterprise-framework

# 2. Initialize npm
npm init -y

# 3. Add the project files from the sections above

# 4. Install dependencies
npm install

# 5. Install Playwright browsers
npx playwright install

# 6. Create environment configuration
cp .env.example .env

# 7. Check TypeScript
npm run typecheck

# 8. Run API tests
npm run test:api

# 9. Run code quality checks
npm run quality

# 10. Generate reports
npm run test:allure