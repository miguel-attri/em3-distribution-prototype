# EM3 Distribution Automation - Demo Talking Points

## Opening Statement (30 seconds)

**"Today I'm going to walk you through a clickable prototype of your EM3 Distribution Automation platform. This shows exactly what the solution will look like once built. Everything you'll see is based on our discovery sessions with Kelli and reflects the priorities we identified together - particularly around the post-$75K cap calculations and expense automation that take the most time."**

---

## Dashboard Home (2 minutes)

### Opening the Homepage

**"This is your main dashboard - your command center for the bi-weekly draw process."**

**Key Points:**
- All three Phase 1 automation modules in one place
- Priority 1 and 2 clearly marked based on our discussions
- Real metrics showing the impact: currently 14-18 hours → saving 5+ hours per cycle
- Two ways to use it: guided workflow or jump directly to any module

**Action:** *Hover over the feature cards to show interactivity*

**"Notice how we've prioritized the Post-$75K Cap Calculator as Priority 1 - that's the 10% OA / 5% WA split calculation that Kelli identified as the biggest time sink."**

---

## Workflow View (3 minutes)

### Click "Start New Draw Process"

**"Let me show you the guided workflow that mirrors Kelli's actual process."**

**Key Points:**
- 5 sequential steps matching the real bi-weekly draw workflow
- Visual progress tracking - always know where you are
- Steps are ordered based on dependencies we discovered
  - Expense comparison first
  - OA splits second (needed before cap calculations)
  - Post-$75K calculations third
  - Review and download last

**Action:** *Click through a few steps to show status changes*

**"Notice the color coding: completed steps are green, current step is highlighted in blue, upcoming steps are greyed out. You can navigate forward and backward through the process."**

**Value Proposition:**
- No more wondering "what's the next step?"
- Built-in validation ensures nothing gets missed
- Progress tracking for transparency

---

## Post-$75K Cap Distribution Calculator (5 minutes)

### Navigate to Calculator (from dashboard or workflow)

**"This is Priority 1 - the automation that eliminates your biggest bottleneck."**

### Step 1: Upload Files

**"The process starts with uploading your key files."**

**Key Points:**
- Draw Report from Bill4Time (we'll integrate directly via API in the final version)
- OA Split Spreadsheet
- Cap Tracking Spreadsheet
- Expense List (from the other automation)

**Action:** *Click "Upload Files" button*

**"In the working version, some of these will be pulled automatically from Bill4Time. For now, this shows the workflow."**

### Step 2: Calculation

**Action:** *Click "Start Calculation" button*

**"The system automatically:"**
- Identifies which attorneys have exceeded their $75K cap
- Calculates the 10% OA splits on excess amounts
- Calculates the 5% WA splits based on hours and rates for each working attorney
- Handles custom split percentages (not just the standard 5%)
- Applies Namwolf special splits where needed

**Action:** *Show the loading state, then results*

### Step 3: Review Results

**"Now let's look at what the system calculated."**

#### Cap Overview Tab
**Key Points:**
- Clear status for each attorney (over cap or under cap)
- Year-to-date firm split totals
- Excess amounts clearly highlighted
- Automatic calculation of distributions

**Action:** *Point to Michael Cohen and Ajay Mago as examples*

**"See here - Michael is $10,240 over his cap, so the system automatically calculated his 10% OA split as $1,024."**

#### WA Splits Detail Tab
**Action:** *Click on "WA Splits Detail" tab*

**"This is where Kelli was spending hours - manually calculating the 5% for each working attorney based on their hours and rates."**

**Key Points:**
- Shows every working attorney on each invoice
- Hours × Rate = Total Amount
- 5% split automatically calculated
- Accounts for non-partner attorneys (like Keith) - his 5% goes back to the OA

**"The system does all this math instantly, factoring in expenses and custom split percentages."**

#### Summary Tab
**Action:** *Click "Summary" tab*

**Key Points:**
- Total distributions at a glance
- Number of attorneys over cap
- Built-in validation checks
- All calculations verified before download

---

## AI-Generated Expense List (3 minutes)

### Navigate to Expense List Module

**"This is Priority 2 - addressing another major pain point from our discovery sessions."**

**Opening:**
**"Kelli mentioned spending hours each draw comparing expense reports line by line. This automation eliminates that detective work."**

### The Process

**Action:** *Show the date range selection*

**Key Points:**
- Select your payment date range
- Upload the Draw Report
- AI extracts and categorizes all expenses automatically

**Action:** *Click through to generated results*

### Results View

**"The system automatically categorizes expenses into two types:"**

#### Attorney Reimbursements
- Expenses marked as reimbursable
- Need to be paid directly to attorneys
- Clearly listed with amounts and descriptions

#### Vendor Payments
- Expenses not marked reimbursable
- Direct vendor payments needed
- Automatically flagged for Bill.com processing

**Key Points:**
- No more manual comparison of two reports
- Instant discrepancy detection
- Export to Excel in the format you need
- Summary shows counts and totals at a glance

**Value Proposition:**
**"What used to take hours of line-by-line comparison now happens in seconds."**

---

## Custom Split Management (4 minutes)

### Navigate to Custom Splits Module

**"This is where you configure all those special arrangements - Namwolf clients, multi-party OA splits, and one-off distributions."**

### Namwolf Clients Tab

**Action:** *Click on "Namwolf Clients" tab*

**Key Points:**
- Special 20/20/60 split arrangement
  - 20% Firm
  - 20% OA
  - 60% WA
- Visual breakdown makes it clear
- All Namwolf clients listed
- Easy to add new ones

**"These special splits are automatically applied during calculations - no manual intervention needed."**

### Custom Splits Tab

**Action:** *Click "Custom Splits" tab*

**"Here's where all your other custom arrangements live."**

**Key Points:**
- Multi-party OA splits (like the 50/50 between Ajay and Jim)
- Custom percentage overrides
- Referral fee tracking
- Scope shows whether it applies to one invoice, one matter, or all matters for a client

**Action:** *Point to the scope column*

**"Notice the scope selector - you define whether a custom split applies to a single invoice, a specific matter, or all matters for that client."**

### Add New Split Tab

**Action:** *Click "Add New Split" tab*

**"When you need to add a new arrangement, here's the interface."**

**Key Points:**
- Simple form with all the fields you need
- Select attorneys from dropdown
- Free-form percentage inputs (not limited to 10%/5%)
- Clear scope selection with visual cards
- Preview before saving

**Action:** *Click through the scope selector cards to show interactivity*

**"The system remembers these configurations and automatically applies them during future draws."**

**Value Proposition:**
**"No more maintaining that separate spreadsheet and manually matching client names - it's all here, integrated into the workflow."**

---

## Technical Implementation (2 minutes)

### High-Level Architecture

**"Let me give you the 30,000-foot view of how this will work:"**

**Phase 1 (what we're proposing to build):**
- This dashboard interface you're seeing
- Bill4Time API integration for automatic data pulls
- The three core automation engines we've walked through
- File upload for any additional inputs
- Export functionality for all outputs

**Phase 2 (future enhancement):**
- Live data feeds for real-time cap tracking
- Additional API integrations (Chase, Bill.com, QuickBooks)
- End-to-end automation with scheduling

**Phase 3 (future enhancement):**
- AI Assistant for ad-hoc questions and discrepancy investigation
- Natural language queries

---

## Timeline & Next Steps (2 minutes)

### Implementation Timeline

**"Based on the scope we've defined:"**

- **Phase 1**: 5-6 weeks
  - Week 1: Architecture + Post-$75K Calculator
  - Week 2: Dashboard + Edge Cases
  - Week 3: Expense List Generator + Testing
  - Week 4: Integration + Technical Testing
  - Weeks 5-6: User Acceptance Testing with Kelli

### Success Criteria

**"Here's how we'll measure success:"**
- Reduce draw processing time by at least 5 hours (from 14-18 hours)
- Kelli successfully completes 2 consecutive draws using the system
- All calculations validated and accurate

### What We Need from You

**"To get started, we'll need:"**
1. Bill4Time API access
2. Example input files from a recent draw
3. Weekly check-ins with Kelli for feedback and edge case identification

---

## Closing (1 minute)

**"So to recap:"**

✅ This prototype shows exactly what you'll be working with
✅ All three Phase 1 modules address the biggest pain points from discovery
✅ The workflow mirrors Kelli's actual process
✅ 5-6 week timeline to go from prototype to working solution
✅ Target of 5+ hours saved per bi-weekly draw

**"What questions do you have? What would you like to see different or adjusted?"**

---

## Handling Common Questions

### Q: "Can we change the percentages?"
**A:** "Absolutely. The system handles any percentage split you define in the Custom Split Management interface - not just the standard 10%/5%. You saw that in the custom splits section."

### Q: "What if we discover new edge cases during testing?"
**A:** "That's exactly what weeks 5-6 are for. We'll work with Kelli to identify edge cases and adjust the calculation logic. The system is designed to be configurable."

### Q: "How hard is it to use?"
**A:** "We designed it around Kelli's actual workflow. If she can do it in Excel, she can do it here - except the system does the calculations for her. The guided workflow makes it even easier."

### Q: "What about Bill4Time's new report they're building?"
**A:** "Great question. We're not dependent on their timeline. We're pulling data via their API, which gives us full control. If their new report comes out and it's helpful, we can incorporate it."

### Q: "Can other people besides Kelli use this?"
**A:** "Yes. The interface is designed to be intuitive. Anyone who understands the draw process could use it. And because it's web-based, it can be accessed from anywhere."

### Q: "What if something goes wrong?"
**A:** "Every calculation includes validation checks and summary screens before finalizing. You always review before exporting. Plus, we keep audit logs of all calculations."

---

## Demo Tips

**Pacing:**
- Total demo: 20-25 minutes
- Leave 10-15 minutes for questions
- Don't rush through the calculator - it's the hero feature

**Interaction:**
- Click around to show it's fully interactive
- Hover over elements to show the polish
- Emphasize "this is a prototype, but it's clickable and navigable"

**Energy:**
- Show enthusiasm for the time savings
- Reference specific pain points from discovery
- Use Kelli's name when referencing workflows ("this is exactly how Kelli does it")

**Closing:**
- Always bring it back to time savings and accuracy
- Emphasize that this is based on real discovery with their team
- Be confident about the 5-6 week timeline
