---
Task ID: 1
Agent: main
Task: Add account management to Admin Panel + fix bugs

Work Log:
- Read all project files (page.tsx, store, translations, API routes, prisma schema)
- Fixed leaderboard DELETE bug: `db.quizSession` → `db.gameSession` (was crashing at runtime)
- Added admin account management API endpoints in /api/players/route.ts:
  - `action=adminDelete` - Admin can delete accounts by name without password
  - `action=listAccounts` - Admin can list all accounts
- Added new Kurdish translations for account management (badini + sorani)
- Updated AdminPanel component with two new views:
  - Create Account view: name, password, confirm password with 👁 eye toggle + accounts list
  - Delete Account view: name, password with 👁 eye toggle + accounts list with quick delete buttons
- Account management buttons placed at TOP of admin panel main view (as user requested)
- Added UserPlus and Users icons to imports
- Cleared leaderboard test data successfully
- Build succeeded with no errors

Stage Summary:
- Account management (create/delete) now available in admin panel at the top
- Admin can create accounts with name, password, confirm password (with 👁 eye toggle)
- Admin can delete accounts by name OR by clicking trash icon next to each account
- Admin can see all existing accounts in both create/delete views
- Leaderboard bug fixed (gameSession instead of quizSession)
- Leaderboard test data cleared
