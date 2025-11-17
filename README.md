# EM3 Distribution Automation - Clickable Prototype

This is a clickable prototype demonstrating the Phase 1 features of the EM3 Attorney Distribution Automation platform.

## Overview

This prototype showcases the core automation features designed to streamline the bi-weekly draw process:

1. **Post-$75K Cap Distribution Calculator** (Priority 1)
   - Automates complex 10% OA / 5% WA split calculations
   - Tracks invoices by payment date
   - Handles custom percentage splits and edge cases

2. **AI-Generated Expense List** (Priority 2)
   - Automatically extracts expenses from Bill4Time
   - Distinguishes between attorney reimbursements and vendor payments
   - Generates formatted Excel-ready expense lists

3. **Custom Split Management**
   - Configure Namwolf clients (20/20/60 splits)
   - Manage multi-party originating attorney splits
   - Define custom arrangements with free-form percentage inputs
   - Scope selector for single invoice, matter, or client-level splits

## Getting Started

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the prototype.

### Build

To build the production version:

```bash
npm run build
npm start
```

## Features

### Dashboard Home
- Overview of all automation modules
- Quick access to each feature
- Time savings and process metrics

### Workflow View
- Step-by-step guided process
- Visual progress tracking
- Sequential workflow with validation

### Calculator Module
- File upload simulation
- Mock cap calculations
- Detailed breakdown of OA and WA splits
- Summary and validation screens

### Expense List Module
- Date range selection
- AI processing simulation
- Categorized expense reports (attorney vs vendor)
- Downloadable results

### Custom Splits Module
- Namwolf client configuration
- Custom split arrangements
- Interactive form for adding new splits
- Scope selection (invoice/matter/client level)

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3
- **Components**: Radix UI + shadcn/ui design system
- **Icons**: Lucide React

## Project Structure

```
em3-distribution-prototype/
├── app/
│   ├── page.tsx                 # Dashboard home
│   ├── workflow/
│   │   └── page.tsx            # Step-by-step workflow
│   ├── calculator/
│   │   └── page.tsx            # Post-$75K calculator
│   ├── expense-list/
│   │   └── page.tsx            # AI expense generator
│   └── custom-splits/
│       └── page.tsx            # Split management
├── components/
│   └── ui/                     # Reusable UI components
└── lib/
    └── utils.ts                # Utility functions
```

## Key Features Demonstrated

### Based on SOW Requirements:

✅ **Admin Dashboard**
- Centralized interface for all automations
- Drag-and-drop file upload UI
- Bill4Time integration ready
- Data validation screens

✅ **Post-$75K Cap Distribution Calculator**
- Automated 10% OA / 5% WA split calculations
- Cap threshold tracking
- Working attorney hour/rate based calculations
- Custom percentage split handling

✅ **AI-Generated Expense List**
- Expense extraction from invoices
- Categorization (attorney vs vendor)
- Reimbursable status flagging
- Summary reports with counts and totals

✅ **Custom Split Management Interface**
- Namwolf client selector (20/20/60 splits)
- Manual override section with free-form inputs
- Scope selector (invoice/matter/client)
- Preview/review screen before execution

### Based on Discovery Transcripts:

The design reflects key insights from the discovery meetings:

- **Priority on expense report comparison** - Automated discrepancy detection between expense reports and draw reports
- **OA split automation** - Handles multi-party OA splits with automatic spreadsheet updates
- **5% calculation complexity** - Addresses the most time-consuming bottleneck with hour/rate based calculations
- **Sequential workflow** - Matches Kelly's actual process flow: expenses first, then OA splits, then cap calculations
- **Namwolf special handling** - Dedicated interface for 20/20/60 split configuration
- **Validation at every step** - Balance checks and discrepancy identification throughout

## Notes

This is a **clickable prototype** with no backend functionality. All data is mocked for demonstration purposes. The interface demonstrates:

- User flows and navigation
- UI/UX design patterns
- Feature organization and accessibility
- Data presentation and validation screens

## Success Criteria (from SOW)

This prototype demonstrates how the solution will:

- ✅ Reduce manual time spent on calculations by at least 5 hours per bi-weekly draw
- ✅ Provide fully functional solution with User Acceptance Testing readiness
- ✅ Handle the current 14-18 hour manual process more efficiently

## Estimated Time Savings

- **Current Process**: 14-18 hours per bi-weekly draw
- **Target Reduction**: 5+ hours per cycle
- **Implementation Timeline**: 5-6 weeks (Phase 1)

---

Generated with Next.js and shadcn/ui
© 2025 EM3 Law Firm - Distribution Automation Project
