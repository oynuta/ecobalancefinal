# EcoBalance

Smart resource monitoring for schools: a landing page and a dashboard, as a flat static site. Plain HTML, CSS and JavaScript. No npm, no build step.

## Files (all in the repository root)
| File | Purpose |
|---|---|
| index.html | Landing page (entry point) |
| style.css | Landing page styles |
| script.js | Landing page behaviour (mobile menu, active link) |
| dashboard.html | Dashboard |
| dashboard.css | Dashboard styles |
| dashboard.js | Dashboard logic, calculations, charts |
| README.md | This file |

## Deploy to Vercel
1. Create a GitHub repository.
2. Upload all seven files directly to the repository root (select the files, not a folder).
3. In Vercel choose Add New, then Project, and import the repository.
4. Framework Preset: **Other**.
5. Leave Build Command empty.
6. Output Directory: leave empty (or set `.` if Vercel asks for one).
7. Deploy. `index.html` is the landing page and `dashboard.html` the dashboard.

## Run locally
Open `index.html` in a browser.

## How the data works
Enter cumulative meter readings with "+ Add reading". Consumption is the difference from the previous reading; expenses are consumption times the price entered. The first reading is a baseline. KPIs compare the last 30 days of data with the 30 days before. Eco Score is the average of (target / actual x 100, capped at 100) for water and electricity. Insights, alerts and recommendations are simple rules, not AI.

Sample data is generated in code, labelled as sample, and never mixed with user-entered data. User data is saved in the browser's localStorage (key `ecobalance_v2`) and stays on that device.

## Not implemented (needs backend or hardware)
Smart-meter / IoT sensor integration, real-time data, accounts and roles, cloud storage, multi-school comparison, real AI analysis, hourly usage analysis.
