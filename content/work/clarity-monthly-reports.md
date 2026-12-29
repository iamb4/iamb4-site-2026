---
project: Clarity Monthly Reports
role:
  - Engineer
categories:
  - engineering
client: Clarity RCM
date: '2026'
summary: >-
  A monthly financial reporting tool that shows dermatology practices their
  revenue, collections and A/R.
cover:
  src: /work/clarity-monthly-reports/practice-analytics-trends.webp
  focus: 100% 50%
  alt: Practice Analytics dashboard with KPI cards and a performance trend chart
images:
  - src: /work/clarity-monthly-reports/practice-analytics-summary.webp
    alt: Practice Analytics summary dashboard with KPI cards and performance trends
  - src: /work/clarity-monthly-reports/practice-analytics-revenue.webp
    alt: Practice Analytics revenue tab with revenue by service and by source
  - src: /work/clarity-monthly-reports/practice-analytics-collections.webp
    alt: >-
      Practice Analytics collections and A/R tab with insurance and patient
      aging
  - src: /work/clarity-monthly-reports/kpi-tooltip.webp
    alt: Close-up of a payments KPI card with its explanatory tooltip
  - src: /work/clarity-monthly-reports/kpi-comparison.webp
    alt: Close-up of a collection rate KPI card comparing with last month
liveUrl: null
status: null
collaborators: []
tools:
  - Next.js
  - React
  - TypeScript
  - Tailwind CSS
  - shadcn/ui
oldUrl: null
---
I built the entire frontend for Clarity Monthly Reports, which turns each practice's monthly billing data into a dashboard the practice can read. A designer on the project created the designs, and others built the backend API. It's part of my work at [Clarity RCM](/work/clarity).

- **Dashboards.** Charts and KPI cards cover revenue, collections and A/R. Each number is compared with the month before, and tooltips explain what it means.
- **Report uploads.** Staff upload and manage each practice's monthly files, which have to match a defined schema.
- **Notifications.** When a report is ready, staff can let the practice know from the same tool.
