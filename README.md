# Planora - Smart Business Simulation Platform

Planora is a full-stack business planning platform that helps entrepreneurs test a business idea before investing money. The user enters basic and advanced assumptions, the Laravel API calculates financial projections, and the React frontend presents dashboards, charts, scenarios, AI-style insights, location comparison, pricing, and a demo checkout flow.

## Platform Summary

The platform is split into two main apps:

- `frontend/`: React + Vite single-page application.
- `laravel/`: Laravel API that owns the core financial calculations and AI analysis rules.

The frontend is responsible for the user experience, visual pages, forms, charts, report export, and pricing modal. The backend is responsible for validating simulation input, preparing normalized simulation payloads, running the financial simulation, generating scenario comparisons, and returning structured insights.

## Main User Flow

1. User opens the React app.
2. Home page explains the product and offers an interactive planning preview.
3. User starts a simulation.
4. User enters business type, country, city, investment, monthly sales, monthly costs, and optional advanced settings.
5. Frontend sends raw form data to `POST /api/simulation-input`.
6. Backend validates the raw form and converts it into a clean simulation payload.
7. Frontend sends that payload to:
   - `POST /api/simulate`
   - `POST /api/scenarios`
   - `POST /api/ai-analysis`
8. Dashboard displays financial KPIs, cost breakdown, cash-flow chart, scenarios, and location comparison.
9. Insights page displays risk level, health score, strengths, weaknesses, recommendations, playbook, action items, and chat-style guidance.
10. Pricing page lets the user view plans and complete a demo checkout.

## Review File List

These are the most important files to read when reviewing the project.

### Frontend Core

| File | Purpose |
| --- | --- |
| `frontend/src/main.jsx` | React entry point. Mounts `App` inside `#root`. |
| `frontend/src/App.jsx` | Main SPA file. Contains page routing state and the main UI components/pages. |
| `frontend/src/App.css` | Main styling for navbar, home, simulation form, dashboard, insights, pricing, modal, print/PDF, and responsive layouts. |
| `frontend/src/index.css` | Global reset, body font, page sizing, and base background/text colors. |
| `frontend/src/api.js` | API client wrapper. Defines backend base URL and exported API calls. |
| `frontend/src/lib/planning.js` | Frontend planning helpers for dropdown options, local display helpers, validation, chart formatting, location comparison, and visual data preparation. |
| `frontend/package.json` | Frontend scripts and dependencies. |
| `frontend/vite.config.js` | Vite configuration. |
| `frontend/eslint.config.js` | ESLint configuration. |

### Frontend Assets

| File | Purpose |
| --- | --- |
| `frontend/src/assets/logo.png` | Main Planora logo used in the navbar. |
| `frontend/src/assets/hero.png` | Hero-related image asset. |
| `frontend/src/assets/react.svg` | Default React asset. |
| `frontend/src/assets/vite.svg` | Default Vite asset. |
| `frontend/public/favicon.svg` | Browser favicon. |
| `frontend/public/icons.svg` | Public icon asset. |

### Backend Core

| File | Purpose |
| --- | --- |
| `laravel/routes/api.php` | API route definitions for simulation, scenarios, AI analysis, options, and input preparation. |
| `laravel/app/Http/Controllers/SimulationController.php` | Runs financial simulation and scenario comparison. Also exposes input preparation/options endpoints through `SimulationInputService`. |
| `laravel/app/Http/Controllers/AIController.php` | Generates structured analysis, risk level, health score, insights, strengths, weaknesses, recommendations, and action items. |
| `laravel/app/Services/SimulationInputService.php` | Backend-owned business defaults, location profiles, validation, suggestions, and conversion from frontend form data to simulation payload. |
| `laravel/app/Http/Controllers/Controller.php` | Base Laravel controller. |
| `laravel/bootstrap/app.php` | Laravel application bootstrap. |
| `laravel/bootstrap/providers.php` | Service provider registration. |
| `laravel/composer.json` | Backend dependencies and scripts. |
| `laravel/phpunit.xml` | PHPUnit/Laravel test configuration. |

### Backend Models And Database

| File | Purpose |
| --- | --- |
| `laravel/app/Models/User.php` | Default Laravel user model. |
| `laravel/app/Models/Project.php` | Project model placeholder. |
| `laravel/app/Models/Simulation.php` | Simulation model with fillable result fields and JSON cast for `results`. |
| `laravel/app/Models/Plan.php` | Pricing plan model with fillable plan data and casts for `features` and `popular`. |
| `laravel/database/migrations/2026_04_25_074712_create_projects_table.php` | Creates `projects` table. |
| `laravel/database/migrations/2026_04_27_120000_create_simulations_table.php` | Creates `simulations` table. |
| `laravel/database/migrations/2026_04_27_120100_create_plans_table.php` | Creates `plans` table. |
| `laravel/database/seeders/PlansTableSeeder.php` | Seeds Free, Pro, and Premium plans. |
| `laravel/database/seeders/DatabaseSeeder.php` | Main database seeder entry point. |
| `laravel/database/factories/UserFactory.php` | Default user factory. |

### Backend Configuration

| File | Purpose |
| --- | --- |
| `laravel/config/app.php` | Main Laravel app config. |
| `laravel/config/cors.php` | Cross-origin API settings. Important for frontend/backend integration. |
| `laravel/config/database.php` | Database connection config. |
| `laravel/config/auth.php` | Auth config. |
| `laravel/config/session.php` | Session config. |
| `laravel/config/cache.php` | Cache config. |
| `laravel/config/queue.php` | Queue config. |
| `laravel/config/filesystems.php` | Filesystem disks. |
| `laravel/config/logging.php` | Logging config. |
| `laravel/config/mail.php` | Mail config. |
| `laravel/config/services.php` | Third-party service config. |

## Frontend Feature Map

Most frontend features currently live in `frontend/src/App.jsx`, with reusable logic extracted to `frontend/src/lib/planning.js`.

### App State And Page Routing

`App` keeps the active page in local React state:

- `home`
- `simulation`
- `dashboard`
- `insights`
- `pricing`

It also stores:

- `formData`: all simulation form values.
- `results`: main simulation output.
- `scenarioData`: low/average/high scenario output.
- `aiData`: AI analysis output.
- `loading`: API loading state.
- `error`: user-facing API error message.
- `pendingScrollTarget`: used to navigate from navbar links to home sections.

This is a simple SPA state machine. No external router is used.

### Navbar And Navigation

Components:

- `Logo`
- `Navbar`

The navbar lets users go to:

- Home
- Features
- How It Works
- Use Cases
- FAQ
- About
- Simulation
- Pricing

For home sections, the app switches to `home`, waits briefly, and scrolls to the requested section.

### Home Page

Component:

- `Home`

Home includes:

- Hero section.
- Interactive runway preview.
- Reserve target slider.
- Expense control slider.
- Planner modes: Save, Balance, Adjust.
- Feature cards.
- How-it-works tabs.
- Use-case cards.
- FAQ accordion.
- About section.

This page is mostly educational and interactive. It does not call the backend.

### Simulation Form

Component:

- `Simulation`

The simulation form collects:

- Business type.
- Country.
- City.
- Initial investment.
- Expected monthly sales.
- Monthly costs.
- Advanced mode fields:
  - Growth expectation.
  - Seasonality dependence.
  - Market stability.
  - Sales confidence.
  - Marketing effort level.
  - Unexpected costs risk.

Validation is displayed on the frontend using helper functions in `frontend/src/lib/planning.js`. The backend also validates again in `SimulationInputService`, so the API remains protected even if frontend validation is bypassed.

### Dashboard

Component:

- `Dashboard`

Dashboard displays:

- Total setup cost.
- Monthly profit.
- Break-even months.
- Profit margin.
- Cost breakdown donut chart.
- Cash-flow timeline.
- Monthly inspector.
- Scenario comparison cards.
- Location comparison cards.
- Enhanced cash-flow cards.
- PDF report export.

Important helper components:

- `Metric`
- `ScenarioComparisonCards`
- `LocationComparisonCards`
- `EnhancedCashFlowCards`

### Insights

Component:

- `Insights`

Insights displays backend-generated AI analysis:

- Health score.
- Risk gauge.
- Summary analysis.
- Key insights.
- Strengths.
- Weaknesses.
- Recommendations.
- Action items.
- Playbook cards.
- Copy buttons.
- Chat-style Q&A panel.

Important helper components:

- `AIPlanetIcon`
- `AIChatPanel`
- `HealthScoreRing`
- `RiskGauge`
- `CopyButton`

The analysis is rule-based in the backend controller. It does not currently call an external AI model.

### Pricing And Checkout

Components:

- `Pricing`
- `Plan`
- `PaymentModal`

Pricing includes:

- Free plan.
- Pro plan.
- Premium plan.
- Active plan saved in `localStorage` as `planora_plan`.
- Demo checkout modal.
- Demo card formatting.
- Processing and success states.

The checkout is frontend-only demo behavior. No real payment is charged.

### PDF/Report Export

The frontend uses:

- `html2canvas`
- `jspdf`

The dashboard and insights pages can be exported/printed. Print-specific CSS exists in `App.css`.

## Frontend Helper Logic

File: `frontend/src/lib/planning.js`

This file contains frontend display and helper logic:

- Business defaults.
- Location profiles.
- Initial form shape.
- Country/city option helpers.
- Location label helpers.
- Risk score formatting helpers.
- Location comparison builder.
- Frontend validation helpers.
- Currency formatting.
- Seasonality label formatting.
- Cash-flow chart coordinate builder.
- Cash-flow reason builder.
- Cost breakdown item builder.
- Donut gradient builder.

Important note: backend-owned simulation payload preparation now lives in `laravel/app/Services/SimulationInputService.php`. `planning.js` still contains some legacy/helper mapping functions for UI compatibility and review visibility, but the main simulation request now asks the backend to prepare the payload.

## API Client

File: `frontend/src/api.js`

The frontend uses `fetch`.

Base URL:

```js
const API = import.meta.env.VITE_API_URL || "https://planora-8.onrender.com/api";
```

This means:

- In production or local development, `VITE_API_URL` can override the backend URL.
- If no env var exists, it uses the deployed Render API.

Exported functions:

| Function | Endpoint | Purpose |
| --- | --- | --- |
| `prepareSimulationInput(data)` | `POST /simulation-input` | Validates raw form data and returns a normalized simulation payload. |
| `simulate(data)` | `POST /simulate` | Runs 24-month financial simulation. |
| `getScenarios(data)` | `POST /scenarios` | Returns low, average, and high-case scenario comparison. |
| `getAI(data)` | `POST /ai-analysis` | Returns analysis, risk, health score, recommendations, and action items. |

## Backend API Routes

File: `laravel/routes/api.php`

### `POST /api/simulation-input`

Controller:

- `SimulationController@prepare`

Service:

- `SimulationInputService::prepare`

Purpose:

- Accept raw frontend form values.
- Validate investment, sales, and costs.
- Apply business defaults.
- Apply location factors.
- Convert advanced form choices into numeric simulation inputs.
- Return:
  - `errors`
  - `suggestions`
  - `payload`

### `GET /api/simulation-options`

Controller:

- `SimulationController@options`

Purpose:

- Returns supported business types and location/city options.

### `POST /api/simulate`

Controller:

- `SimulationController@simulate`

Purpose:

- Runs a 24-month financial projection.
- Calculates setup cost.
- Calculates monthly revenue/cost/profit.
- Applies growth, cost growth, seasonality, volatility, campaign boost, and shock costs.
- Determines break-even month.
- Determines risk level.

Returns:

- `project_type`
- `size`
- `total_cost`
- `monthly_revenue`
- `monthly_cost`
- `monthly_profit`
- `break_even_months`
- `risk_level`
- `is_profitable`
- `breakdown`
- `cash_flow`

### `POST /api/scenarios`

Controller:

- `SimulationController@scenarios`

Purpose:

- Creates three scenario cases:
  - `low_case`
  - `average_case`
  - `high_case`

Each scenario adjusts:

- Capital.
- Sales.
- Costs.
- Employees.

Returns per scenario:

- Initial capital.
- Monthly sales.
- Monthly costs.
- Monthly profit.
- Break-even months.
- Risk level.
- Employees.

### `POST /api/ai-analysis`

Controller:

- `AIController@analyze`

Purpose:

- Converts simulation results into a structured decision report.

Returns:

- `analysis`
- `risk_level`
- `health_score`
- `key_insights`
- `strengths`
- `weaknesses`
- `recommendations`
- `action_items`

The current AI analysis is deterministic/rule-based. It does not call OpenAI or another external AI API.

## Financial Simulation Logic

File: `laravel/app/Http/Controllers/SimulationController.php`

The simulation uses project size to choose setup and employee assumptions:

| Size | Rent | Staff | Equipment | Marketing | Employee Cost |
| --- | --- | --- | --- | --- | --- |
| small | 20% | 20% | 30% | 10% | 500 |
| medium | 25% | 25% | 30% | 15% | 700 |
| large | 30% | 30% | 30% | 20% | 900 |

The backend calculates:

1. Setup costs:
   - Rent.
   - Staff.
   - Equipment.
   - Marketing.
2. Total setup cost.
3. Base monthly cost:
   - 20% of setup cost.
   - Employee monthly cost.
   - User monthly fixed costs.
4. 24-month cash flow:
   - Revenue trend.
   - Seasonality factor.
   - Volatility factor.
   - Campaign factor.
   - Cost growth.
   - One-time shock costs.
5. Average monthly revenue, cost, and profit.
6. Break-even month.
7. Risk level.

Risk logic:

- `high`: monthly profit is zero or negative.
- `medium`: profitable, but break-even is more than 12 months.
- `low`: profitable and break-even is within 12 months.

## Input Preparation Logic

File: `laravel/app/Services/SimulationInputService.php`

This service is the backend source of truth for preparing simulation input.

It owns:

- Business defaults:
  - Retail Store.
  - Cafe.
  - Online Business.
  - Freelance Service.
- Country/city location profiles.
- Cost factors.
- Sales factors.
- Volatility adjustment.
- Rent ranges.
- Average salary values.
- Validation rules.
- Suggested monthly costs.
- Employee count defaults.
- Mapping advanced options into numeric values.

Examples:

- `growthExpectation = fast` becomes `monthly_growth_percent = 2.0`.
- `marketStability = unstable` increases volatility.
- `salesConfidence = low` increases volatility.
- `marketingPlan = strong` creates campaign boost in month 11.
- `unexpectedCosts = high` adds a shock cost in month 7.

## AI Analysis Logic

File: `laravel/app/Http/Controllers/AIController.php`

Inputs:

- Monthly profit.
- Break-even months.
- Monthly sales.
- Monthly costs.
- Initial investment.
- Profit margin.

The controller calculates:

- Risk level.
- Health score from 0 to 100.
- Main analysis paragraph.
- Key insights.
- Strengths.
- Weaknesses.
- Recommendations.
- Action items.

Health score starts at 50 and changes based on:

- Profit.
- Profit ratio.
- Break-even speed.
- Profit margin.
- Cost-to-sales ratio.

## Database Design

The current API mostly calculates and returns data directly. The database structure exists for future persistence and pricing plans.

### `projects`

Stores basic project information:

- `project_type`
- `size`
- `capital`
- `monthly_revenue`

### `simulations`

Stores simulation output and metadata:

- `user_id`
- `project_type`
- `size`
- `capital`
- `monthly_revenue`
- `monthly_costs`
- `monthly_profit`
- `break_even_months`
- `risk_level`
- `results` JSON

### `plans`

Stores pricing plans:

- `name`
- `slug`
- `price_cents`
- `interval`
- `features` JSON
- `popular`

`PlansTableSeeder` seeds:

- Free.
- Pro.
- Premium.

## Environment Setup

### Backend

From `laravel/`:

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan db:seed
php artisan serve
```

### Frontend

From `frontend/`:

```bash
npm install
npm run dev
```

Optional frontend API URL:

```bash
VITE_API_URL=http://127.0.0.1:8000/api
```

On Windows PowerShell, if `npm` is blocked by execution policy, use:

```bash
npm.cmd run dev
npm.cmd run build
```

## Available Scripts

### Frontend

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

### Backend

```bash
php artisan serve
php artisan test
php artisan migrate
php artisan db:seed
composer install
composer test
```

## Verification Status

The project was verified with:

```bash
npm.cmd run build
php artisan test
```

Current result:

- Frontend build passes.
- Backend tests pass.

## Current Clean-Code Notes

What is already improved:

- Backend now owns simulation input preparation through `SimulationInputService`.
- Frontend API URL is configurable with `VITE_API_URL`.
- Frontend planning helpers were extracted from `App.jsx` into `frontend/src/lib/planning.js`.
- Laravel dependencies are installed locally.
- `.env` was created locally and `APP_KEY` was generated.

What should be improved next:

- Split `frontend/src/App.jsx` into smaller page/component files.
- Split `frontend/src/App.css` into feature-based CSS modules or organized stylesheets.
- Move duplicated frontend/backend business defaults into a shared API-driven options flow.
- Persist simulations into the `simulations` table.
- Move pricing plans from hardcoded React data to backend `plans` API.
- Add feature tests for:
  - `POST /api/simulation-input`
  - `POST /api/simulate`
  - `POST /api/scenarios`
  - `POST /api/ai-analysis`

## Suggested Frontend Refactor Structure

Recommended future structure:

```text
frontend/src/
  api/
    client.js
    simulationApi.js
  components/
    Navbar.jsx
    Logo.jsx
    Metric.jsx
    CopyButton.jsx
  pages/
    Home.jsx
    Simulation.jsx
    Dashboard.jsx
    Insights.jsx
    Pricing.jsx
  features/
    simulation/
      SimulationForm.jsx
      simulationHelpers.js
    dashboard/
      CostBreakdown.jsx
      CashFlowChart.jsx
      ScenarioComparisonCards.jsx
      LocationComparisonCards.jsx
    insights/
      HealthScoreRing.jsx
      RiskGauge.jsx
      AIChatPanel.jsx
    pricing/
      Plan.jsx
      PaymentModal.jsx
  lib/
    planning.js
  styles/
    base.css
    layout.css
    home.css
    simulation.css
    dashboard.css
    insights.css
    pricing.css
```

## Suggested Backend Refactor Structure

Recommended future structure:

```text
laravel/app/
  Services/
    SimulationInputService.php
    SimulationCalculator.php
    ScenarioService.php
    AIAnalysisService.php
  Http/
    Controllers/
      SimulationController.php
      AIController.php
      PlanController.php
    Requests/
      PrepareSimulationInputRequest.php
      SimulateRequest.php
      ScenarioRequest.php
      AIAnalysisRequest.php
```

This would keep controllers thin and make each feature easier to test.

## Deployment Notes

Current frontend fallback API:

```text
https://planora-8.onrender.com/api
```

Current demo URL mentioned in the old README:

```text
https://planora-cyan.vercel.app/
```

For deployment:

- Set `VITE_API_URL` in the frontend hosting platform.
- Set Laravel environment variables in the backend hosting platform.
- Ensure CORS allows the deployed frontend domain.
- Run Laravel migrations on the backend host if database persistence is enabled.

## Quick Review Checklist

Use this order when reviewing the code:

1. Read `README.md`.
2. Read `frontend/src/api.js`.
3. Read `laravel/routes/api.php`.
4. Read `laravel/app/Services/SimulationInputService.php`.
5. Read `laravel/app/Http/Controllers/SimulationController.php`.
6. Read `laravel/app/Http/Controllers/AIController.php`.
7. Read `frontend/src/lib/planning.js`.
8. Read `frontend/src/App.jsx`.
9. Read `frontend/src/App.css`.
10. Read models, migrations, and seeders.
11. Run `npm.cmd run build`.
12. Run `php artisan test`.
