---
project: Clarity RCM
role:
  - Engineer
categories:
  - engineering
client: Clarity RCM
date: '2026'
startDate: '2025'
order: 1
summary: >-
  Billing and revenue cycle tools for dermatology practices: an admin app for
  statements, claims and reconciliation.
cover:
  src: /work/clarity/statements-blurred.webp
  alt: 'Clarity RCM admin: statements table with status badges'
images:
  - src: /work/clarity/organization-config-blurred.webp
    alt: 'Clarity RCM admin: organization configuration form'
  - src: /work/clarity/patient-guarantors-blurred.webp
    alt: 'Clarity RCM admin: patient guarantors table'
  - src: /work/clarity/claims.webp
    alt: 'Clarity RCM admin: claims table'
  - src: /work/clarity/tasks-blurred.webp
    alt: 'Clarity RCM admin: tasks table with assignees'
  - src: /work/clarity/statement-upload-blurred.webp
    alt: 'Clarity RCM admin: statement upload with a file drop zone'
  - src: /work/clarity/users-blurred.webp
    alt: 'Clarity RCM admin: users with roles and permissions'
  - src: /work/clarity/roles.webp
    alt: 'Clarity RCM admin: roles list'
  - src: /work/clarity/permissions.webp
    alt: 'Clarity RCM admin: granular permission settings'
  - src: /work/clarity/create-tag-dialog.webp
    alt: 'Clarity RCM admin: "Create New Tag" dialog'
liveUrl: null
status: null
collaborators: []
tools:
  - Next.js
  - React
  - TypeScript
  - Tailwind CSS
  - shadcn/ui
  - Auth0
oldUrl: null
---
I'm a front-end engineer on the small team building Clarity RCM's admin app from the ground up. It's where staff manage patients, statements, reconciliation and organizations, built with Next.js, React, TypeScript, Tailwind and shadcn/ui. The app handles patient billing data, so access control and security were core requirements from the start.

- **Permissions.** I built detailed, Auth0-backed permissions across the app. Each role sees only the views and actions it needs, which keeps access to patient data to a minimum.
- **Secure previews.** I designed a way to preview patient-facing billing pages from the admin app using short-lived, signed tokens. It replaced a server-to-server design with a simpler one.
- **Credentials.** I built the screens for storing each practice's API secrets, with masked inputs and access limited by permission.
- **Billing workflows.** I built core statement and reconciliation workflows, along with the tools for configuring organizations.
- **Shared components.** I led the move from a legacy CSS system to Tailwind and shadcn/ui, replacing one-off styles with reusable components.

The app's reporting tool has its own page: [Clarity Monthly Reports](/work/clarity-monthly-reports).
