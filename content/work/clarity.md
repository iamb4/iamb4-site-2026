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
  An internal admin portal for dermatology billing, used by operations,
  engineering and admin teams.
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
  - Storybook
  - Auth0
oldUrl: null
---
I'm driving development of Clarity RCM's admin portal, the internal app its operations, engineering and admin teams use to manage statements, reconciliation, tasks and organizations. I'm part of the small team building it from the ground up with Next.js, React, TypeScript and shadcn/ui.

- **Core features.** I've built much of the reconciliation, task management, organization setup and notifications.
- **Secure branding preview.** Staff can see each practice's logo and colors in the separate patient-facing app without leaving the admin portal. I designed the connection around signed, short-lived tokens, which replaced a more complex server-to-server design.
- **Permissions.** The portal handles patient billing data, so each role sees only the views and actions it needs. I built those permissions on Auth0, along with the screens that store each practice's API credentials.
- **Design system.** I led the move from a legacy CSS system to Tailwind and shadcn/ui, and set up the Storybook library and linting rules the team works from.

The portal's reporting tool has its own page: [Clarity Monthly Reports](/work/clarity-monthly-reports).
